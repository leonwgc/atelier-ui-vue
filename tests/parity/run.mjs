import { verifyFoundationInteraction } from './foundation-interactions.mjs';
import { verifyDataInteraction } from './data-interactions.mjs';
import { inputPopupCases, openInputPopup, verifyInputInteraction } from './input-interactions.mjs';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import vue from '@vitejs/plugin-vue';
import { chromium } from '@playwright/test';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const reference = resolve(process.env.ATELIER_REACT || resolve(root, '../atelier-ui'));
const catalog = JSON.parse(await readFile(resolve(root, 'demo/catalog.json'), 'utf8'));
const requested = process.env.CASES?.split(',');
const built = process.env.PARITY_DIST === '1';
const inputOpen = process.env.PARITY_STATE === 'input-open';
const cases = catalog.filter(
  ({ name }) => (!requested || requested.includes(name)) && (!inputOpen || inputPopupCases.has(name)),
);
const out = resolve(
  root,
  'test-results/parity',
  process.env.PARITY_RUN || (inputOpen ? 'input-open' : 'default'),
);
await mkdir(out, { recursive: true });
if (!existsSync(resolve(reference, 'src/index.ts')))
  throw new Error('Set ATELIER_REACT to the installed React reference checkout.');
// Keep the build-under-test stable if development rebuilds dist while the browsers are navigating.
const packageSnapshot = built ? await mkdtemp(resolve(out, 'dist-')) : undefined;
if (packageSnapshot) await cp(resolve(root, 'dist'), packageSnapshot, { recursive: true });
const server = await createServer({
  root,
  cacheDir: resolve(root, 'node_modules/.vite-parity-' + (built ? 'package' : 'source')),
  configFile: false,
  logLevel: 'error',
  plugins: [vue()],
  esbuild: { jsx: 'automatic' },
  resolve: {
    dedupe: ['vue'],
    alias: [
      {
        find: /^atelier-ui-vue\/(.+)$/,
        replacement: built ? packageSnapshot + '/$1.js' : resolve(root, 'src/entries') + '/$1.ts',
      },
      { find: 'atelier-reference', replacement: resolve(reference, 'src/index.ts') },
      ...['react', 'react-dom'].map((find) => ({
        find,
        replacement: resolve(reference, 'node_modules', find),
      })),
    ],
  },
  optimizeDeps: {
    noDiscovery: true,
    include: ['vue', 'react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
  },
  server: { host: '127.0.0.1', port: 0, fs: { allow: [root, reference] }, watch: null },
});
await server.listen();
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
);
const results = [];
const profiles = [
  { id: 'desktop-zh-light', locale: 'zh-CN', theme: 'light', width: 900 },
  { id: 'mobile-en-dark', locale: 'en-US', theme: 'dark', width: 375 },
];
try {
  for (const profile of profiles.filter((p) => !process.env.PROFILE || p.id === process.env.PROFILE)) {
    const context = await browser.newContext({
      viewport: { width: profile.width, height: 600 },
      reducedMotion: 'reduce',
      deviceScaleFactor: 1,
      timezoneId: 'UTC',
    });
    const pages = await Promise.all([context.newPage(), context.newPage()]);
    for (const page of pages) page.setDefaultTimeout(4500);
    const errors = [];
    for (const page of pages) page.on('pageerror', (error) => errors.push(error.message));
    for (const { name } of cases) {
      errors.length = 0;
      const record = { name, profile: profile.id };
      const base = server.resolvedUrls.local[0] + 'tests/parity/';
      try {
        await Promise.all(
          pages.map(async (page, i) => {
            await page.goto(
              base +
                (i ? 'vue' : 'react') +
                '.html?' +
                new URLSearchParams({ case: name, locale: profile.locale, theme: profile.theme }),
            );
            await page.locator('#example > *').first().waitFor({ state: 'attached', timeout: 8000 });
            await page.evaluate(
              () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
            );
          }),
        );
        if (errors.length) throw new Error(errors.join(' | '));
        if (inputOpen) await Promise.all(pages.map((page) => openInputPopup(page, name)));
        const buffers = await Promise.all(
          pages.map((p) => p.screenshot({ animations: 'disabled', caret: 'hide' })),
        );
        const [a, b] = buffers.map((b) => PNG.sync.read(b));
        const diff = new PNG({ width: a.width, height: a.height });
        record.differentPixels = pixelmatch(a.data, b.data, diff.data, a.width, a.height, {
          threshold: 0.03,
        });
        if (record.differentPixels) {
          const prefix = resolve(out, profile.id + '-' + name);
          await Promise.all(
            ['-react.png', '-vue.png', '-diff.png'].map((suffix, index) =>
              writeFile(prefix + suffix, [...buffers, PNG.sync.write(diff)][index]),
            ),
          );
        }
        if (!inputOpen)
          await Promise.all(
            pages.map(async (page, index) => {
              try {
                await verifyFoundationInteraction(page, name);
                await verifyDataInteraction(page, name);
                await verifyInputInteraction(page, name);
              } catch (error) {
                throw new Error((index ? 'Vue' : 'React') + ' ' + name + ': ' + error.message);
              }
            }),
          );
        if (errors.length) throw new Error(errors.join(' | '));
      } catch (error) {
        record.error = [error.message, ...errors].join(' | ');
      }
      results.push(record);
      if (record.error || record.differentPixels) console.log(JSON.stringify(record));
    }
    await context.close();
  }
} finally {
  await browser.close();
  await server.close();
  if (packageSnapshot) await rm(packageSnapshot, { recursive: true, force: true });
  await writeFile(resolve(out, 'results.json'), JSON.stringify(results, null, 2));
}
const failed = results.filter((r) => r.error || r.differentPixels);
console.log(
  `${results.length - failed.length}/${results.length} matching screenshots across ${cases.length} examples`,
);
if (failed.length) process.exitCode = 1;
