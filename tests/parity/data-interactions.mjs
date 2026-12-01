import { expect } from '@playwright/test';
import { verifyDataProps } from './data-props.mjs';

export async function verifyDataInteraction(page, name) {
  const example = page.locator('#example');
  switch (name) {
    case 'Anchor': {
      await page.evaluate(() => {
        const target = document.createElement('section');
        target.id = 'review';
        target.style.marginTop = '110vh';
        target.style.minHeight = '110vh';
        document.body.append(target);
      });
      const link = example.getByRole('link', { name: 'Review' });
      await link.click();
      await expect(link).toHaveAttribute('aria-current', 'location');
      await expect(page).toHaveURL(/#review$/);
      break;
    }
    case 'Breadcrumb':
      await expect(example.locator('[aria-current="page"]')).toHaveText(
        'Sketchbook',
      );
      await example.getByRole('link', { name: 'Library' }).click();
      await expect(page).toHaveURL(/#library$/);
      break;
    case 'Calendar': {
      const grid = example.getByRole('grid');
      await expect(grid.getByRole('gridcell')).toHaveCount(42);
      const cell = grid.locator('[aria-selected="true"]');
      await cell.press('ArrowRight');
      await page.keyboard.press('Enter');
      await expect(cell).toHaveText('4');
      await example.getByRole('radio').last().click();
      await expect(grid.getByRole('gridcell')).toHaveCount(12);
      await grid.getByRole('gridcell').nth(6).click();
      await expect(grid.getByRole('gridcell')).toHaveCount(42);
      break;
    }
    case 'Carousel': {
      const buttons = example.getByRole('tab');
      await expect(buttons.first()).toHaveAttribute('aria-selected', 'true');
      await buttons.first().press('ArrowRight');
      await expect(buttons.last()).toHaveAttribute('aria-selected', 'true');
      await example.locator('.at-carousel__arrow--next').click();
      await expect(buttons.first()).toHaveAttribute('aria-selected', 'true');
      break;
    }
    case 'Collapse': {
      const control = example.getByRole('button', { name: /Draft/ });
      await control.press('Enter');
      await expect(example.getByRole('region')).toHaveText(
        'Prepare the draft.',
      );
      await control.press('Space');
      await expect(control).toHaveAttribute('aria-expanded', 'false');
      break;
    }
    case 'Countdown':
      await expect(example.locator('.at-statistic__value')).toHaveText(
        '00:00:00',
      );
      break;
    case 'Descriptions':
      await expect(example.locator('dt')).toHaveText(['Name', 'Stock']);
      await expect(example.locator('dd')).toHaveText(['Canvas', '18']);
      break;
    case 'Image':
    case 'ImagePreviewGroup': {
      const trigger = example.locator('.at-image__mask');
      await trigger.click();
      const dialog = page.getByRole('dialog');
      await expect(dialog).toBeFocused();
      await dialog.press('+');
      await expect(dialog.locator('.at-image-preview__scale')).toHaveText(
        '125%',
      );
      await dialog.press('r');
      await expect(dialog.locator('.at-image-preview__img')).toHaveCSS(
        'transform',
        /matrix\(0, 1.25, -1.25, 0, 0, 0\)/,
      );
      await dialog.press('0');
      await expect(dialog.locator('.at-image-preview__scale')).toHaveText(
        '100%',
      );
      await dialog.press('Escape');
      await expect(dialog).toHaveCount(0);
      await expect(trigger).toBeFocused();
      break;
    }
    case 'List':
      await expect(example.getByRole('listitem')).toHaveText([
        'Canvas',
        'Paper',
      ]);
      break;
    case 'ListItem':
      await expect(example.locator('.at-list__meta-title')).toHaveText(
        'Sketchbook',
      );
      await expect(example.locator('.at-list__meta-description')).toHaveText(
        'Notes and drawings',
      );
      break;
    case 'Listy':
      await expect(example.getByRole('listitem')).toHaveText([
        'Canvas',
        'Paper',
        'Glass',
      ]);
      await expect(example.locator('[data-index="2"]')).toHaveCSS(
        'transform',
        'matrix(1, 0, 0, 1, 0, 64)',
      );
      break;
    case 'Masonry': {
      const items = example.locator('.at-masonry--ready .at-masonry__item');
      await expect(items).toHaveCount(3);
      const boxes = await Promise.all(
        [0, 1, 2].map((i) => items.nth(i).boundingBox()),
      );
      expect(boxes[1].x).toBeGreaterThan(boxes[0].x);
      expect(boxes[2].y).toBeGreaterThan(boxes[0].y);
      break;
    }
    case 'Menu': {
      const draft = example.getByRole('menuitem', { name: 'Draft' });
      const review = example.getByRole('menuitem', { name: 'Review' });
      await draft.press('ArrowDown');
      await expect(review).toBeFocused();
      await review.press('Enter');
      await expect(review).toHaveAttribute('aria-current', 'page');
      break;
    }
    case 'Pagination': {
      const current = example.locator('[aria-current="page"]');
      await expect(current).toHaveText('1');
      await example.getByRole('button').last().click();
      await expect(current).toHaveText('2');
      await example.getByRole('combobox').click();
      await page.getByRole('option', { name: '20', exact: true }).click();
      await expect(current).toHaveText('1');
      await expect(example.getByRole('combobox')).toContainText('20');
      break;
    }
    case 'QRCode':
      await expect(example.locator('.at-qrcode__svg path')).toHaveAttribute(
        'd',
        /^M[\d ]+h/,
      );
      break;
    case 'Splitter': {
      const bar = example.getByRole('separator');
      const panel = example.locator('.at-splitter__panel').first();
      const previous = await panel.boundingBox();
      await bar.press('ArrowRight');
      await expect
        .poll(async () => (await panel.boundingBox()).width)
        .toBeCloseTo(previous.width + 10, 0);
      await bar.press('Shift+ArrowLeft');
      await expect
        .poll(async () => (await panel.boundingBox()).width)
        .toBeCloseTo(previous.width - 30, 0);
      break;
    }
    case 'Statistic':
      await expect(example.locator('.at-statistic__int')).toHaveText('1,234');
      await expect(example.locator('.at-statistic__decimal')).toHaveText('.50');
      break;
    case 'Steps':
      await expect(
        example.locator('[aria-current="step"] .at-steps__title'),
      ).toHaveText('Review');
      await expect(
        example.locator('.at-steps__item--finish .at-steps__indicator'),
      ).toHaveText('✓');
      break;
    case 'Table': {
      const rows = example.locator('tbody tr');
      const sort = example.locator('.at-table__sort');
      await sort.click();
      await expect(rows.first()).toContainText('Canvas');
      await sort.click();
      await expect(rows.first()).toContainText('Paper');
      break;
    }
    case 'Tabs': {
      const tabs = example.getByRole('tab');
      await tabs.first().press('ArrowRight');
      await expect(tabs.last()).toBeFocused();
      await expect(example.getByRole('tabpanel')).toHaveText(
        'Review the changes.',
      );
      await tabs.last().press('Home');
      await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
      break;
    }
    case 'Timeline':
      await expect(example.locator('.at-timeline__label')).toHaveText([
        '09:30',
        '11:30',
      ]);
      await expect(example.locator('.at-timeline__content')).toHaveText([
        'Draft saved',
        'Review',
      ]);
      break;
    case 'Tree': {
      const root = example.locator('[data-key="materials"]');
      const child = example.locator('[data-key="paper"]');
      await root.press('ArrowRight');
      await expect(child).toBeFocused();
      await child.press('Space');
      await expect(root).toHaveAttribute('aria-checked', 'mixed');
      await child.press('ArrowLeft');
      await expect(root).toBeFocused();
      await root.press('ArrowLeft');
      await expect(root).toHaveAttribute('aria-expanded', 'false');
      break;
    }
    case 'Watermark':
      await expect(example.locator('.at-watermark__mark')).toHaveCSS(
        'background-image',
        /data:image\/png/,
      );
      await expect(example.locator('.at-watermark__mark')).toHaveCSS(
        'pointer-events',
        'none',
      );
      break;
  }
  await verifyDataProps(page, name);
}
