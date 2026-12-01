import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { preview } from 'vite';
import { chromium, expect } from '@playwright/test';
import { readPropertyExamples } from '../demo/prop-examples-plugin.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const catalog = JSON.parse(await readFile(resolve(root, 'demo/catalog.json'), 'utf8'));
const api = JSON.parse(await readFile(resolve(root, 'demo/api.json'), 'utf8'));
const groups = readPropertyExamples();
const parent = {
  Controller: 'Form',
  FormProvider: 'Form',
  GridCol: 'Grid',
  LayoutHeader: 'Layout',
  LayoutContent: 'Layout',
  LayoutSider: 'Layout',
  LayoutFooter: 'Layout',
  Title: 'Typography',
  Text: 'Typography',
  Paragraph: 'Typography',
  Link: 'Typography',
  ListItemMeta: 'ListItem',
  SplitterPanel: 'Splitter',
};
for (const { name } of catalog) {
  for (const member of api[name]) {
    assert(groups.get(name)?.has(member.name), 'Missing ' + name + '.' + member.name);
  }
}
const server = await preview({
  root: resolve(root, 'demo'),
  configFile: false,
  logLevel: 'error',
  build: { outDir: resolve(root, 'demo-dist') },
  preview: { host: '127.0.0.1', port: 0 },
});
let browser;
const failures = [];
let count = 0;
try {
  browser = await chromium.launch(
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
  );
  const context = await browser.newContext({
    viewport: { width: 1080, height: 740 },
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = await context.newPage();
  page.setDefaultTimeout(3500);
  let active = '';
  page.on('pageerror', (e) => failures.push(active + ' — ' + e.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') failures.push(active + ' — ' + msg.text());
  });
  const site = server.resolvedUrls.local[0];
  await page.goto(site);
  async function select(owner, key) {
    const slug = catalog.find((c) => c.name === (parent[owner] ?? owner))?.slug;
    assert(slug, 'Missing group ' + owner);
    const value = owner + '.' + key;
    active = value;
    await page.evaluate(
      (fragment) => {
        location.hash = fragment;
      },
      '/' + slug + '?' + new URLSearchParams({ example: value }),
    );
    await page.waitForFunction(
      (name) => document.querySelector('.prop-preview')?.dataset.example === name,
      value,
    );
    return page.locator('.prop-preview');
  }
  for (const [owner, rows] of groups) {
    for (const [name, source] of rows) {
      try {
        await select(owner, name);
        // Compare the browser's source to the same fenced SFC that the build compiled.
        await page
          .locator('.prop-actions button')
          .nth(1)
          .evaluate((button) => button.click());
        assert.equal(await page.locator('.prop-code code').textContent(), source);
        count++;
      } catch (error) {
        failures.push(active + ' — ' + error.message);
      }
    }
  }

  async function verify(owner, name, run) {
    try {
      await run(await select(owner, name));
    } catch (e) {
      failures.push(active + ' — ' + e.message);
    }
  }
  await verify('Button', 'onClick', async (p) => {
    await p.getByRole('button').click();
    await expect(p.locator('output')).toHaveText('onClick');
  });
  await verify('Input', 'onUpdate:modelValue', async (p) => {
    await p.getByRole('textbox').fill('Sketchbook');
    await expect(p.locator('output')).toContainText('Sketchbook');
  });
  await verify('Switch', 'onUpdate:checked', async (p) => {
    await p.getByRole('switch').press('Space');
    await expect(p.locator('output')).toContainText('× 1');
  });
  await verify('Checkbox', 'disabled', async (p) => {
    const boxes = p.getByRole('checkbox');
    await expect(boxes.last()).toBeDisabled();
    await boxes.first().press('Space');
    await expect(boxes.last()).toBeEnabled();
  });
  await verify('Tabs', '#panel', async (p) => {
    await p.getByRole('tab', { name: 'Review' }).click();
    await expect(p.locator('strong')).toHaveText('Review the changes.');
  });
  await verify('Form', 'useFieldArray', async (p) => {
    await p.getByRole('button', { name: 'Add sketch' }).click();
    await expect(p.getByRole('listitem')).toHaveCount(2);
  });
  await verify('App', 'message', async (p) => {
    await p.getByRole('button').click();
    await expect(page.locator('.at-message').last()).toContainText('Saved');
  });
  await verify('ListItem', 'actions', async (p) => {
    await expect(p.locator('.at-list__action')).toHaveCount(2);
  });
  await verify('Locale', 'createTranslator', async (p) => {
    const before = await p.locator('output').textContent();
    await p.getByRole('button').click();
    await expect(p.locator('output')).not.toHaveText(before);
  });
  await verify('Button', 'variant', async (p) => {
    await p.getByRole('combobox').click();
    await page.getByRole('option', { name: 'danger', exact: true }).click();
    await expect(p.getByRole('button', { name: 'Aurora Studio' })).toHaveClass(/danger/);
    await page.locator('.prop-actions button').first().click();
    await expect(p.getByRole('button', { name: 'Aurora Studio' })).toHaveClass(/primary/);
    await page.locator('.prop-actions button').nth(2).click();
    assert.equal(
      await page.evaluate(() => navigator.clipboard.readText()),
      groups.get('Button').get('variant'),
    );
    await page.reload();
    await expect(p).toHaveAttribute('data-example', 'Button.variant');
  });
  console.log(
    count +
      ' SFC previews, ' +
      groups.size +
      ' component groups, ' +
      Object.values(api).flat().length +
      ' API rows checked',
  );
  if (failures.length) throw new Error('\n' + failures.join('\n'));
} finally {
  await browser?.close();
  await server.close();
}
