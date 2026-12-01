import { expect } from '@playwright/test';

// These steps run against the same public example in each adapter.
export async function verifyInputInteraction(page, name) {
  const root = page.locator('#example');
  const box = root.getByRole('combobox').first();
  const input = root.locator('input').first();
  switch (name) {
    case 'Input':
      await input.fill('Canvas');
      await expect(root.locator('.at-field__count')).toHaveText('6');
      await root.getByRole('button').click();
      await expect(input).toHaveValue('');
      await expect(root.locator('.at-field__count')).toHaveText('0');
      break;
    case 'Textarea': {
      const area = root.getByRole('textbox');
      await area.fill('Sketch\nPaper');
      await expect(root.locator('.at-field__count')).toHaveText('12');
      break;
    }
    case 'InputSearch':
      await input.fill('Paper');
      await input.press('Enter');
      await root.getByRole('button', { name: 'Search' }).click();
      await expect(input).toHaveValue('Paper');
      break;
    case 'InputPassword': {
      const toggle = root.getByRole('button');
      await expect(input).toHaveAttribute('type', 'password');
      await toggle.press('Enter');
      await expect(input).toHaveAttribute('type', 'text');
      await expect(toggle).toHaveAttribute('aria-pressed', 'true');
      await toggle.press('Space');
      await expect(input).toHaveAttribute('type', 'password');
      break;
    }
    case 'InputNumber': {
      const spin = root.getByRole('spinbutton');
      await spin.press('ArrowUp');
      await expect(spin).toHaveValue('6');
      await spin.fill('999');
      await spin.press('Enter');
      await expect(spin).toHaveValue('20');
      break;
    }
    case 'InputOTP': {
      const digits = root.getByRole('textbox');
      await digits.nth(2).fill('34');
      await expect(digits.last()).toHaveValue('4');
      await expect(digits.last()).toBeFocused();
      await digits.last().press('Backspace');
      await expect(digits.last()).toHaveValue('');
      break;
    }
    case 'Checkbox': {
      await expect(input).toHaveJSProperty('indeterminate', true);
      await input.press('Space');
      await expect(input).toHaveJSProperty('checked', true);
      await expect(input).toHaveJSProperty('indeterminate', true);
      break;
    }
    case 'Radio':
      await input.press('Space');
      await expect(input).toBeChecked();
      break;
    case 'Switch':
      await input.press('Space');
      await expect(input).not.toBeChecked();
      await input.press('Space');
      await expect(input).toBeChecked();
      break;
    case 'CheckboxGroup': {
      const boxes = root.getByRole('checkbox');
      await boxes.nth(1).press('Space');
      await expect(boxes.first()).toBeChecked();
      await expect(boxes.nth(1)).toBeChecked();
      await expect(boxes.last()).toBeDisabled();
      break;
    }
    case 'RadioGroup': {
      const radios = root.getByRole('radio');
      await radios.nth(1).press('ArrowLeft');
      await expect(radios.first()).toBeChecked();
      await expect(radios.nth(1)).not.toBeChecked();
      await expect(radios.last()).toBeDisabled();
      break;
    }
    case 'Select': {
      await box.click();
      const query = root.locator('.at-selector__search');
      await query.fill('Canvas');
      await expect(page.getByRole('option')).toHaveCount(1);
      await query.press('Enter');
      await expect(box).toHaveAttribute('aria-expanded', 'false');
      await expect(box).toContainText('Canvas');
      await root.locator('.at-selector__clear').click();
      await expect(box.locator('.at-selector__placeholder')).toBeVisible();
      break;
    }
    case 'AutoComplete':
      await box.fill('Pap');
      await expect(page.getByRole('option')).toHaveCount(1);
      await box.press('ArrowDown');
      await box.press('Enter');
      await expect(box).toHaveValue('paper');
      await expect(box).toHaveAttribute('aria-expanded', 'false');
      break;
    case 'Cascader':
      await box.click();
      await page.getByRole('option', { name: 'Material' }).click();
      await page.getByRole('option', { name: 'Paper' }).click();
      await expect(box).toContainText('Material / Paper');
      await expect(box).toHaveAttribute('aria-expanded', 'false');
      await root.locator('.at-selector__clear').click();
      await expect(box.locator('.at-selector__placeholder')).toBeVisible();
      break;
    case 'TreeSelect': {
      await box.press('Enter');
      await expect(page.locator('.at-tree-select__node.at-option--active')).toHaveText('Material');
      await box.press('ArrowRight');
      await page.getByRole('treeitem').filter({ hasText: 'Paper' }).click();
      await expect(box).toContainText('Paper');
      await expect(box).toHaveAttribute('aria-expanded', 'false');
      break;
    }
    case 'ColorPicker': {
      const trigger = root.locator('.at-color-picker');
      await trigger.press('Enter');
      const field = page.locator('.at-color-picker__input input');
      await field.fill('#123456');
      await field.press('Enter');
      await expect(trigger).toContainText('#123456');
      const hue = page.locator('.at-color-picker__hue [role=slider]');
      const before = await hue.getAttribute('aria-valuenow');
      await hue.press('ArrowRight');
      await expect(hue).not.toHaveAttribute('aria-valuenow', before);
      await page.keyboard.press('Escape');
      await expect(trigger).toHaveAttribute('aria-expanded', 'false');
      break;
    }
    case 'DatePicker':
      await input.fill('2025-05-19');
      await expect(input).toHaveValue('2025-05-19');
      break;
    case 'DateRangePicker': {
      const fields = root.locator('input');
      await fields.first().fill('2025-04-04');
      await expect(fields.last()).toHaveAttribute('min', '2025-04-04');
      await fields.last().fill('2025-04-09');
      await expect(fields.first()).toHaveAttribute('max', '2025-04-09');
      break;
    }
    case 'MultipleDatePicker': {
      const trigger = root.getByRole('button').first();
      await trigger.click();
      await page.getByRole('gridcell', { selected: true }).click();
      await expect(trigger).not.toContainText('2025-04-03');
      break;
    }
    case 'TimePicker':
    case 'TimeRangePicker': {
      await box.click();
      const hours = page.getByRole('listbox').first();
      await hours.getByRole('option', { name: '08', exact: true }).click();
      await page.locator('.at-time-picker__ok').click();
      await expect(box).toContainText('08:30');
      await expect(box).toHaveAttribute('aria-expanded', 'false');
      break;
    }
    case 'GradientPicker': {
      const gradient = root.locator('.at-gradient-picker');
      await gradient.locator(':scope > button').click();
      await expect(gradient.locator('.at-gradient-picker__stop')).toHaveCount(3);
      await gradient.locator('.at-gradient-picker__stop').last().locator(':scope > button').click();
      await expect(gradient.locator('.at-gradient-picker__stop')).toHaveCount(2);
      break;
    }
    case 'Mentions': {
      const area = root.getByRole('textbox');
      await area.fill('Hi @Al');
      const option = page.getByRole('option');
      await expect(option).toHaveCount(1);
      await area.press('Enter');
      await expect(area).toHaveValue('Hi @Alex ');
      await expect(option).toHaveCount(0);
      break;
    }
    case 'Rate': {
      const stars = root.getByRole('slider');
      await stars.press('ArrowRight');
      await expect(stars).toHaveAttribute('aria-valuenow', '3.5');
      await stars.press('End');
      await expect(stars).toHaveAttribute('aria-valuenow', '5');
      break;
    }
    case 'Segmented': {
      const radios = root.getByRole('radio');
      await radios.first().press('ArrowRight');
      await expect(radios.nth(1)).toHaveAttribute('aria-checked', 'true');
      await expect(radios.nth(1)).toBeFocused();
      await radios.nth(1).press('ArrowRight');
      await expect(radios.first()).toHaveAttribute('aria-checked', 'true');
      break;
    }
    case 'Slider': {
      const handle = root.getByRole('slider');
      await handle.press('ArrowLeft');
      await expect(handle).toHaveAttribute('aria-valuenow', '39');
      await handle.press('End');
      await expect(root.locator('output')).toHaveText('100');
      break;
    }
    case 'Transfer': {
      const lists = root.locator('.at-transfer__panel');
      await lists.first().getByRole('checkbox', { name: 'Canvas' }).press('Space');
      await root.locator('.at-transfer__actions button').first().click();
      await expect(lists.last().getByRole('checkbox', { name: 'Canvas' })).toHaveCount(1);
      await lists.last().getByRole('textbox').fill('Paper');
      await expect(lists.last().getByRole('checkbox', { name: 'Canvas' })).toHaveCount(0);
      break;
    }
    case 'Upload':
      await input.setInputFiles({
        name: 'sketch.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('Atelier'),
      });
      await expect(root.getByRole('listitem')).toContainText('sketch.txt');
      await root.getByRole('listitem').getByRole('button').click();
      await expect(root.getByRole('listitem')).toHaveCount(0);
      break;
  }
}

export const inputPopupCases = new Set([
  'Select', 'AutoComplete', 'TimePicker', 'Cascader', 'TreeSelect',
  'ColorPicker', 'Mentions', 'MultipleDatePicker',
]);

export async function openInputPopup(page, name) {
  const example = page.locator('#example');
  if (name === 'Mentions') await example.getByRole('textbox').fill('@');
  else if (name === 'ColorPicker') await example.locator('.at-color-picker').click();
  else if (name === 'MultipleDatePicker') await example.getByRole('button').click();
  else await example.getByRole('combobox').first().click();
  await expect(page.locator('.at-popup').first()).toBeVisible();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}
