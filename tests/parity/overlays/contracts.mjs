import assert from 'node:assert/strict';
import { expect } from '@playwright/test';

export async function verifyContracts(page, url, theme, locale) {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText(value) {
          window.copied = value;
          return Promise.resolve();
        },
      },
    });
  });
  await page.goto(url + '?case=VueContracts&theme=' + theme + '&locale=' + locale);
  const button = (name) => page.getByRole('button', { name, exact: true });
  const id = (key) => page.locator('[data-id="' + key + '"]');
  const count = async (selector, n) => {
    await page.waitForFunction(
      ([selector, n]) => document.querySelectorAll(selector).length === n,
      [selector, n],
      { timeout: 3000 },
    );
  };
  const focus = (locator) => expect(locator).toBeFocused();
  await id('accept').waitFor();

  // The custom button stops native events. Both its own handler and the overlay must still run.
  const trigger = button('Custom action');
  await trigger.click();
  assert.equal(await page.locator('[data-request]').innerText(), 'true');
  assert.equal(await trigger.getAttribute('aria-expanded'), 'false');
  await count('[role=menu]', 0);
  await id('accept').click();
  await trigger.press('ArrowDown');
  await count('[role=menu]', 1);
  const menu = page.getByRole('menu');
  await focus(menu);
  assert.match(await menu.getAttribute('aria-activedescendant'), /item-1$/);
  await menu.press('End');
  await menu.press('Enter');
  await count('[role=menu]', 0);
  assert.match(await page.locator('[data-log]').innerText(), /trigger,item-b,select-b/);
  await focus(trigger);
  await trigger.press('ArrowDown');
  await menu.press('Tab');
  await count('[role=menu]', 0);
  await focus(id('after-menu'));
  await id('disable').click();
  await trigger.press('ArrowDown');
  await count('[role=menu]', 0);

  await id('dialog').click();
  const modal = page.locator('.at-modal');
  await focus(modal);
  assert.equal(await modal.locator('.at-modal__footer').count(), 0);
  assert.equal(await modal.locator('em').innerText(), 'Dialog details');
  await page.keyboard.press('Shift+Tab');
  await focus(button('Open drawer'));
  await page.keyboard.press('Tab');
  await focus(modal.locator('.at-modal__close'));
  await button('Nested popup').click();
  await count('.at-popover__panel', 1);
  await button('Inside popup').focus();
  await page.keyboard.press('Escape');
  await count('.at-popover__panel', 0);
  await count('.at-modal', 1);
  await focus(button('Nested popup'));
  await button('Open drawer').click();
  const drawer = page.locator('.at-drawer');
  await focus(drawer);
  await page.keyboard.press('Escape');
  await count('.at-drawer', 1);
  assert.equal(await drawer.evaluate((el) => getComputedStyle(el).height), '120px');
  await button('Dismiss drawer').click();
  await count('.at-drawer', 0);
  await focus(button('Open drawer'));
  await page.keyboard.press('Escape');
  await count('.at-modal', 0);
  await focus(id('dialog'));

  await button('Ask').click();
  await focus(button('Agree'));
  await button('Skip').click();
  await count('[role=alertdialog]', 0);
  await focus(button('Ask'));
  await id('async').click();
  await button('Commit').press('Enter');
  assert.equal(await button('Commit').isDisabled(), true);
  assert.equal(await button('Cancel').isDisabled(), true);
  await page.keyboard.press('Escape');
  await count('.at-modal', 1);
  // The demo owns the rejection callback. It may settle independently while the dialog is modal.
  await id('reject').evaluate((el) => el.click());
  await page.getByRole('alert').waitFor();
  assert.equal(await page.getByRole('alert').innerText(), 'Retry required');
  await button('Commit').press('Enter');
  await count('.at-modal', 0);
  assert.match(await page.locator('[data-log]').innerText(), /ok,ok$/);

  const space = id('spacing');
  assert.equal(await space.locator('i').count(), 1);
  await id('space-change').click();
  await count('[data-id=spacing] i', 2);
  await id('space-change').click();
  await count('[data-id=spacing] i', 1);
  const paragraph = page.locator('.at-typography--paragraph');
  await paragraph.locator('.at-typography__expand').click();
  await paragraph.locator('.at-typography__action').click();
  const editor = page.getByRole('textbox');
  await focus(editor);
  assert.equal(await editor.getAttribute('maxlength'), '12');
  await editor.fill('Cancelled');
  await editor.press('Escape');
  assert.equal(await paragraph.locator('.at-typography__paragraph-text').innerText(), 'Initial');
  await paragraph.locator('.at-typography__action').click();
  await editor.fill('Saved');
  await editor.press('Enter');
  assert.equal(await paragraph.locator('.at-typography__paragraph-text').innerText(), 'Saved');
  assert.equal(await page.locator('strong i u del mark kbd code').innerText(), 'Rich');
  await page.locator('.at-typography__action').last().click();
  await page.waitForFunction(() => window.copied === 'Rich');
  assert.match(await page.locator('[data-log]').innerText(), /expanded,cancel-edit,end,end,copied$/);

  await id('tour').click();
  await count('.at-tour__card', 1);
  await count('.at-tour__mask', 0);
  assert.equal(
    await page.locator('.at-tour__spotlight').evaluate((el) => getComputedStyle(el).borderRadius),
    '7px',
  );
  assert.equal(await page.locator('.at-tour__indicators').innerText(), '1 / 2');
  await button('Continue').click();
  await count('.at-tour__mask', 1);
  assert.equal(await page.locator('.at-tour__title').innerText(), 'Finish');
  await button('Complete').click();
  await focus(id('tour'));
  const back = button('Return');
  assert.equal(await back.getAttribute('type'), 'reset');
  assert.equal(await back.locator('.at-float-button__badge').innerText(), '7');

  await id('notify').click();
  await count('.at-feedback-host > .at-message', 1);
  assert.equal(await page.locator('.at-notification').getAttribute('data-at-theme'), theme);
  assert.equal(await page.locator('.at-notification').getAttribute('lang'), locale);
  await id('clear').click();
  await count('[data-at-feedback-host]', 0);
  assert.equal(await page.locator('[data-trace]').innerText(), '2');
}
