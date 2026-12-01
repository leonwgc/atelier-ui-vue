import assert from 'node:assert/strict';
import { verifyContracts } from './contracts.mjs';
import * as fs from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import vue from '@vitejs/plugin-vue';
import { chromium } from '@playwright/test';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const reference = resolve(process.env.ATELIER_REACT || resolve(root, '../atelier-ui'));
const cases =
  'Modal Drawer Tooltip Dropdown Popover Popconfirm Message Notification Tour FloatButton Affix BackTop Typography Flex Space Layout Grid App'.split(
    ' ',
  );
const query = process.argv.slice(2);
async function run() {
  const server = await createServer({
    root,
    configFile: false,
    logLevel: 'error',
    plugins: [vue()],
    esbuild: { jsx: 'automatic' },
    resolve: {
      alias: [
        { find: /^atelier-ui-vue\/(.+)$/, replacement: resolve(root, 'src/entries') + '/$1.ts' },
        { find: 'atelier-reference', replacement: resolve(reference, 'src') },
        ...['react', 'react-dom'].map((find) => ({
          find,
          replacement: resolve(reference, 'node_modules', find),
        })),
      ],
    },
    server: { host: '127.0.0.1', port: 0, watch: null, fs: { allow: [root, reference] } },
    optimizeDeps: {
      entries: ['tests/parity/overlays/react.html', 'tests/parity/overlays/vue.html'],
      include: ['vue', 'react', 'react-dom/client', 'react/jsx-runtime'],
    },
  });
  await server.listen();
  const browser = await chromium.launch(
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
  );
  const out = resolve(root, 'test-results', 'overlays');
  await fs.mkdir(out, { recursive: true });
  try {
    const result = [];
    for (const [theme, locale, width] of [
      ['light', 'en-US', 880],
      ['dark', 'zh-CN', 375],
    ]) {
      const context = await browser.newContext({ viewport: { width, height: 560 }, reducedMotion: 'reduce' });
      for (const name of cases.filter((s) => !query.length || query.includes(s))) {
        const snapshots = [];
        for (const kind of ['react', 'vue']) {
          const page = await context.newPage();
          page.setDefaultTimeout(3200);
          const errors = [];
          page.on('pageerror', (e) => errors.push(e.message));
          try {
            await page.goto(
              server.resolvedUrls.local[0] +
                'tests/parity/overlays/' +
                kind +
                '.html?case=' +
                name +
                '&theme=' +
                theme +
                '&locale=' +
                locale,
            );
            await page.locator('output').waitFor();
            const output = async () => {
              await page.waitForTimeout(40);
              return page.locator('output').innerText();
            };
            const btn = (s) => page.getByRole('button', { name: s, exact: true });
            if (['Modal', 'Drawer', 'Popconfirm', 'Tour'].includes(name)) await btn('Open').click();
            if (name === 'Dropdown') {
              await btn('Open').press('ArrowDown');
              const menu = page.getByRole('menu');
              await menu.waitFor();
              // Compare the same keyboard state even when the reference first tries to focus a hidden popup.
              await menu.focus();
            }
            if (name === 'Tooltip') await page.locator('.at-tooltip__trigger').focus();
            if (name === 'Popover') await btn('Open').hover();
            if (name === 'Affix' || name === 'BackTop')
              await page.locator('.scroll').evaluate((el) => (el.scrollTop = 150));
            if (name === 'FloatButton') await btn('Actions').click();
            if (name === 'Popover') await page.locator('.at-popover__panel').waitFor();
            if (name === 'Tooltip') {
              await page.getByRole('tooltip').waitFor();
              // Font metrics can settle after the first DOM measurement. Exercise real viewport repositioning.
              await page.evaluate(() => document.fonts.ready);
              await page.waitForTimeout(400);
              await page.setViewportSize({ width: width + 16, height: 560 });
              await page.evaluate(() => new Promise(requestAnimationFrame));
              await page.setViewportSize({ width, height: 560 });
              await page.evaluate(() => window.dispatchEvent(new Event('resize')));
            }
            if (name === 'Affix') await page.locator('.at-affix--fixed').waitFor();
            if (name === 'BackTop') await page.locator('.at-back-top--visible').waitFor();
            if (name === 'App') await btn('Message').click();
            await page.waitForTimeout(400);
            await page.evaluate(
              () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
            );
            const buffer = await page.screenshot();

            await fs.writeFile(resolve(out, name + '-' + theme + '-' + kind + '.png'), buffer);
            snapshots.push(PNG.sync.read(buffer));
            switch (name) {
              case 'Modal':
                assert.equal(await page.getByRole('dialog').getAttribute('lang'), locale);
                await page.locator('.at-modal__footer button').last().press('Enter');
                assert.equal(await output(), 'OK');
                assert.equal(await btn('Open').evaluate((el) => document.activeElement === el), true);
                break;
              case 'Drawer':
                await btn('Action').click();
                assert.equal(await output(), 'Action');
                await page.keyboard.press('Escape');
                assert.equal(await page.getByRole('dialog').count(), 0);
                break;
              case 'Tooltip':
                assert.equal(await page.getByRole('tooltip').innerText(), 'Help text');
                await page.keyboard.press('Escape');
                assert.equal(await page.getByRole('tooltip').count(), 0);
                break;
              case 'Dropdown':
                await page.getByRole('menu').press('ArrowDown');
                await page.waitForFunction(() =>
                  document
                    .querySelector('[role=menu]')
                    ?.getAttribute('aria-activedescendant')
                    ?.endsWith('item-2'),
                );
                await page.getByRole('menu').press('Enter');
                assert.equal(await output(), 'b');
                assert.equal(await page.getByRole('menu').count(), 0);
                break;
              case 'Popover':
                await page.locator('.at-popover__panel').hover();
                await page.waitForTimeout(170);
                assert.equal(await page.getByRole('dialog').count(), 1);
                await page.keyboard.press('Escape');
                assert.equal(await page.getByRole('dialog').count(), 0);
                break;
              case 'Popconfirm':
                await page.locator('.at-popconfirm__actions button').last().click();
                await page.getByRole('alert').waitFor();
                await page.locator('.at-popconfirm__actions button').last().click();
                assert.equal(await output(), 'Confirmed');
                break;
              case 'Message':
                await page.getByRole('alert').getByRole('button').click();
                assert.equal(await output(), 'Closed');
                break;
              case 'Notification':
                await page.locator('.at-notification button').click();
                assert.equal(await output(), 'Closed');
                break;
              case 'Tour':
                await page.locator('.at-tour__button--next').click();
                assert.equal(await page.locator('.at-tour__title').innerText(), 'Last');
                await page.keyboard.press('ArrowLeft');
                assert.equal(await page.locator('.at-tour__title').innerText(), 'First');
                await page.locator('.at-tour__button--next').click();
                await page.locator('.at-tour__button--next').click();
                assert.equal(await output(), 'Finished');
                break;
              case 'FloatButton':
                assert.equal(await page.locator('.at-float-button__badge').innerText(), '99+');
                await btn('Child').click();
                assert.equal(await output(), 'Child');
                await page.keyboard.press('Escape');
                assert.equal(await btn('Actions').getAttribute('aria-expanded'), 'false');
                break;
              case 'Affix':
                assert.equal(await output(), 'Fixed');
                await page.locator('.scroll').evaluate((el) => (el.scrollTop = 0));
                await page.locator('.at-affix:not(.at-affix--fixed)').waitFor();
                assert.equal(await output(), 'Ready');
                break;
              case 'BackTop':
                await page.locator('.at-back-top').click();
                assert.equal(await output(), 'Top');
                assert.equal(await page.locator('.scroll').evaluate((el) => el.scrollTop), 0);
                break;
              case 'Typography':
                await page.locator('.at-typography__expand').click();
                await page.locator('.at-typography--paragraph .at-typography__action').click();
                const area = page.getByRole('textbox');
                await area.fill('Edited');
                await area.press('Enter');
                assert.match(await page.locator('.at-typography--paragraph').innerText(), /Edited/);
                assert.equal(await page.locator('h2').innerText(), 'Heading');
                assert.equal(await page.locator('strong code').innerText(), 'Inline');
                assert.equal(await page.locator('a').getAttribute('href'), '#destination');
                break;
              case 'Space':
                assert.equal((await page.locator('.at-space').innerText()).replace(/\s/g, ''), 'A·B·C');
                break;
              case 'Flex':
                assert.equal(
                  await page.locator('.at-flex').evaluate((el) => getComputedStyle(el).flexDirection),
                  'column',
                );
                break;
              case 'Layout':
                assert.equal(
                  await page.locator('.at-layout__sider').evaluate((el) => getComputedStyle(el).width),
                  '140px',
                );
                break;
              case 'Grid':
                assert.equal(
                  await page.locator('.at-grid').evaluate((el) => getComputedStyle(el).columnGap),
                  '8px',
                );
                break;
              case 'App':
                await page.locator('.at-message button').click();
                await btn('Notification').click();
                await page.locator('.at-notification button').click();
                await btn('Confirm').click();
                await page.locator('.at-modal__footer button').last().press('Enter');
                await page.getByRole('alert').waitFor();
                await page.locator('.at-modal__footer button').last().press('Enter');
                assert.equal(await output(), 'Confirmed');
                break;
            }
            assert.deepEqual(errors, []);
          } catch (error) {
            result.push({ kind, name, theme, error: String(error).slice(0, 750), errors });
            console.log('FAIL', JSON.stringify(result.at(-1)));
          } finally {
            await page.close();
          }
        }
        if (snapshots.length === 2) {
          const [a, b] = snapshots;
          const pixels = pixelmatch(a.data, b.data, null, a.width, a.height, { threshold: 0.03 });
          result.push({ name, theme, pixels });
          console.log(name, theme, pixels);
        }
      }
      if (!query.length || query.includes('VueContracts')) {
        const page = await context.newPage();
        page.setDefaultTimeout(3500);
        try {
          await verifyContracts(
            page,
            server.resolvedUrls.local[0] + 'tests/parity/overlays/vue.html',
            theme,
            locale,
          );
          result.push({ name: 'VueContracts', theme, passed: true });
          console.log('VueContracts', theme, 'passed');
        } catch (error) {
          result.push({ name: 'VueContracts', theme, error: String(error.stack) });
          console.error(error.stack);
        } finally {
          await page.close();
        }
      }
      await context.close();
    }
    await fs.writeFile(resolve(out, 'results.json'), JSON.stringify(result, null, 2));
    process.exitCode = result.some((r) => r.error || r.pixels) ? 1 : 0;
  } finally {
    await browser.close();
    await server.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
