import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, expect } from '@playwright/test';
import { preview } from 'vite';
import { verifyWorkflows } from './workflows.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const catalog = JSON.parse(await readFile(resolve(root, 'demo/catalog.json'), 'utf8'));
const api = JSON.parse(await readFile(resolve(root, 'demo/api.json'), 'utf8'));
const manifest = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
const design = JSON.parse(await readFile(resolve(root, 'design-tokens.json'), 'utf8'));
const moduleCount = Object.entries(manifest.exports).filter(
  ([key, entry]) => key !== '.' && typeof entry === 'object' && entry.import,
).length;
const tokenCount = new Set(
  Object.values(design.tokens).flatMap((group) =>
    Object.values(group).map((token) => token.cssVariable),
  ),
).size;
const source = Object.fromEntries(
  await Promise.all(
    catalog.map(async (item) => [
      item.slug,
      (await readFile(resolve(root, 'demo/examples', item.name + '.vue'), 'utf8')).trim(),
    ]),
  ),
);
await readFile(resolve(root, 'demo-dist/index.html'), 'utf8');
const server = await preview({
  root,
  configFile: false,
  build: { outDir: 'demo-dist' },
  preview: { host: '127.0.0.1', port: 0 },
  logLevel: 'error',
});
const host = server.resolvedUrls.local[0];
let browser;
const issues = [];
const record = (profile, route, message) => {
  issues.push({ profile, route, message });
  console.error(profile, route, message.split('\n').slice(0, 3).join(' '));
};
const profiles = [
  { locale: 'zh-CN', theme: 'light', width: 1100 },
  { locale: 'en-US', theme: 'dark', width: 1100 },
  { locale: 'zh-CN', theme: 'dark', width: 375 },
  { locale: 'en-US', theme: 'light', width: 375 },
];
const center = (rect) => rect.y + rect.height / 2;
async function checkAlignment(page, profile) {
  const alignments = await page.locator('.sidebar nav a').evaluateAll((links) =>
    links.flatMap((link) => {
      const a = link.getBoundingClientRect(),
        b = link.querySelector('i').getBoundingClientRect();
      return Math.abs(a.top + a.height / 2 - (b.top + b.height / 2)) > 1 ? [link.title] : [];
    }),
  );
  expect(alignments, 'Sidebar icon alignment ' + profile).toEqual([]);
}
async function checkNavigation(page, profile) {
  const sidebar = page.locator('.sidebar'),
    nav = sidebar.getByRole('navigation');
  const narrow = profile.width < 760;
  const toggle = page.locator(narrow ? '.mobile-toggle' : '.rail-toggle');
  const other = page.locator(narrow ? '.rail-toggle' : '.mobile-toggle');
  await expect(toggle).toBeVisible();
  await expect(other).toBeHidden();
  if (narrow) {
    await toggle.click();
    await expect(sidebar).toBeInViewport();
  } else {
    const arrow = await toggle.boundingBox(),
      crumb = await page.locator('.crumb').boundingBox();
    expect(Math.abs(center(arrow) - center(crumb))).toBeLessThanOrEqual(1);
  }
  await expect(nav.locator('a')).toHaveCount(catalog.length);
  await checkAlignment(page, profile.locale);
  const group = nav.locator('.category').first();
  await group.click();
  await expect(group).toHaveAttribute('aria-expanded', 'false');
  await group.click();
  await expect(group).toHaveAttribute('aria-expanded', 'true');
  if (narrow) {
    await nav.locator('a[href="#/table"]').click();
    await expect(sidebar).not.toBeInViewport();
    await expect(page.locator('.scrim')).toHaveCount(0);
  } else {
    await toggle.click();
    await expect(page.locator('.docs')).toHaveClass(/compact/);
    await checkAlignment(page, 'compact');
    const displaced = await nav.locator('a').evaluateAll(
      (links) =>
        links.filter((link) => {
          const a = link.getBoundingClientRect(),
            b = link.querySelector('i').getBoundingClientRect();
          return Math.abs(a.left + a.width / 2 - b.left - b.width / 2) > 1;
        }).length,
    );
    expect(displaced).toBe(0);
    await nav.locator('a[href="#/table"]').click();
    await toggle.click();
  }
  await expect(page).toHaveURL(/#\/table$/);

  const trigger = page.locator('.search-trigger');
  if (narrow) {
    const icon = await trigger.locator('svg').boundingBox(),
      button = await trigger.boundingBox();
    expect(Math.abs(icon.x + icon.width / 2 - button.x - button.width / 2)).toBeLessThanOrEqual(1);
  }
  await page.keyboard.press('Control+k');
  const dialog = page.getByRole('dialog'),
    input = dialog.locator('input');
  await expect(input).toBeFocused();
  await input.fill('not-a-component');
  await expect(dialog.locator('.results p')).toBeVisible();
  await input.fill('input');
  await input.press('ArrowDown');
  const destination = await dialog.locator('.results .active').innerText();
  await input.press('Enter');
  await expect(dialog).toHaveCount(0);
  await expect(page.locator('main h1').first()).toContainText(destination);
  await trigger.click();
  await expect(input).toBeFocused();
  await input.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await page.locator('.example-toolbar button').click();
  const text = await page.locator('.source pre').textContent();
  await page.locator('.source button').click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(text);

  const oldLang = await page.locator('html').getAttribute('lang');
  const oldTheme = await page.locator('html').getAttribute('data-at-theme');
  await page.locator('.tools button').nth(1).click();
  await page.locator('.tools button').nth(2).click();
  const expectedLang = oldLang === 'en-US' ? 'zh-CN' : 'en-US',
    expectedTheme = oldTheme === 'light' ? 'dark' : 'light';
  const route = page.url();
  await page.reload();
  await expect(page).toHaveURL(route);
  await expect(page.locator('html')).toHaveAttribute('lang', expectedLang);
  await expect(page.locator('html')).toHaveAttribute('data-at-theme', expectedTheme);
  await expect(page.locator('main h1').first()).toContainText(destination);
}
async function checkOverview(page, profile) {
  const english = profile.locale === 'en-US';
  await page.goto(host);
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(page.locator('main h1')).toHaveText('Atelier UI Vue');
  await expect(page.locator('.sidebar [aria-current="page"]')).toHaveAttribute('href', '#/overview');
  await expect(page.locator('.overview-stats dd')).toHaveText([
    String(catalog.length),
    String(moduleCount),
    String(api.Form.filter((item) => item.name.startsWith('use')).length),
    String(tokenCount),
  ]);
  const groups = [...new Set(catalog.map((item) => item.group))];
  const categories = page.locator('.overview-categories button');
  await expect(categories).toHaveCount(groups.length);
  for (const [i, group] of groups.entries()) {
    await categories.nth(i).click();
    await expect(categories.nth(i)).toHaveAttribute('aria-pressed', 'true');
    const hrefs = await page
      .locator('.overview-components a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(hrefs).toEqual(
      catalog.filter((item) => item.group === group).map((item) => '#/' + item.slug),
    );
  }
  await page.locator('.overview-components a').first().click();
  await expect(page.locator('main h1')).toContainText(
    catalog.find((item) => item.group === groups.at(-1)).name,
  );
  await page.goBack();
  await page.getByRole('button', { name: english ? 'Browse components' : '浏览组件' }).click();
  await expect(page.locator('#component-directory')).toBeFocused();
  await page.locator('.overview-playground').getByRole('radio', { name: 'danger' }).click();
  await page.locator('.overview-sample button').click();
  await expect(page.locator('.overview-sample output')).toContainText('1');
  await page.getByRole('button', { name: english ? 'Quick start' : '快速入门' }).click();
  await expect(page.locator('#quick-start')).toBeFocused();
  await page
    .locator('.overview-start')
    .getByRole('radio', { name: english ? 'Use in a project' : '在项目里使用' })
    .click();
  await expect(page.locator('.overview-install')).toContainText(
    'npm install ../atelier-ui-vue/atelier-ui-vue-' + manifest.version + '.tgz',
  );
  await page.locator('.overview-terminal button').click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toEqual(
    'npm ci\nnpm run build\nnpm pack',
  );
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(overflow, 'Overview fits viewport').toBeLessThanOrEqual(1);
  await page.locator('.overview-workflows').click();
  await expect(page).toHaveURL(/#\/workflows$/);
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(page.locator('main h1')).toHaveText(english ? 'Workflows' : '业务场景');
  await expect(page.locator('.sidebar [aria-current="page"]')).toHaveAttribute('href', '#/workflows');
  if (profile.width < 760) {
    await page.locator('.mobile-toggle').click();
    await expect(page.locator('.guide-links a[href="#/workflows"]')).toBeFocused();
    const difference = await page
      .locator('.guide-links a')
      .first()
      .evaluate((link) => {
        const box = link.getBoundingClientRect(),
          icon = link.querySelector('svg').getBoundingClientRect();
        return Math.abs(box.top + box.height / 2 - icon.top - icon.height / 2);
      });
    expect(difference, 'Mobile guide icon alignment').toBeLessThanOrEqual(1);
    await page.keyboard.press('Escape');
    await expect(page.locator('.mobile-toggle')).toBeFocused();
  }
}
async function checkProfile(profile) {
  const name = profile.width + '-' + profile.locale + '-' + profile.theme;
  const ctx = await browser.newContext({
    viewport: { width: profile.width, height: 760 },
    colorScheme: profile.theme,
    reducedMotion: 'reduce',
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  // Seed only the first navigation, allowing subsequent preference changes and reloads to use the real UI.
  await ctx.addInitScript((settings) => {
    if (!sessionStorage.getItem('site-seeded')) {
      localStorage.setItem('atelier-vue-lang', settings.locale);
      localStorage.setItem('atelier-vue-theme', settings.theme);
      sessionStorage.setItem('site-seeded', '1');
    }
  }, profile);
  const page = await ctx.newPage();
  page.setDefaultTimeout(3000);
  let route = '';
  page.on('pageerror', (error) => record(name, route, error.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') record(name, route, msg.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) record(name, route, response.status() + ' ' + response.url());
  });
  try {
    route = 'overview';
    try {
      await checkOverview(page, profile);
      route = 'workflows';
      await verifyWorkflows(page, profile);
    } catch (error) {
      record(name, route, error.message);
    }
    for (const item of catalog) {
      route = item.slug;
      try {
        await page.goto(host + '#/' + item.slug);
        await expect(page.locator('html')).toHaveAttribute('lang', profile.locale);
        await expect(page.locator('html')).toHaveAttribute('data-at-theme', profile.theme);
        await expect(page.locator('.workspace > main > h1')).toContainText(item.name);
        await expect(page.locator('.sidebar [aria-current=page]')).toHaveAttribute(
          'href',
          '#/' + item.slug,
        );
        await page.locator('.preview > *').first().waitFor({ state: 'attached' });
        await page.locator('.example-toolbar button').click();
        await expect(page.locator('.source pre code')).toHaveText(source[item.slug], {
          useInnerText: false,
        });
        if (api[item.name]?.length)
          await expect(page.locator('.api tbody tr')).toHaveCount(api[item.name].length);
        const width = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
        if (width[0] > width[1] + 1)
          throw new Error('Document overflows horizontally: ' + width.join(' > '));
        await page.locator('.example-toolbar button').click();
      } catch (error) {
        record(name, route, error.message);
      }
    }
    route = 'navigation/search/copy/preferences';
    try {
      await checkNavigation(page, profile);
    } catch (error) {
      record(name, route, error.message);
    }
  } finally {
    await ctx.close();
  }
  console.log(name + ': ' + catalog.length + ' routes checked');
}
try {
  browser = await chromium.launch(
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
  );
  // Clipboard is shared by browser contexts. Check profiles in series so copied code can be verified.
  for (const profile of profiles) await checkProfile(profile);
} finally {
  await browser?.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}
if (issues.length) {
  console.error(JSON.stringify(issues, null, 2));
  process.exitCode = 1;
} else
  console.log(
    catalog.length * profiles.length +
      ' component routes plus overview, workflows, navigation, search, clipboard and persistence in four configurations passed',
  );
