import { expect } from '@playwright/test';

// Both fixture hosts apply the payload as public component props, after the initial example has mounted.
function setProps(page, props) {
  return page.evaluate(async (detail) => {
    window.dispatchEvent(new CustomEvent('atelier:fixture', { detail }));
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  }, props);
}
export async function verifyDataProps(page, name) {
  const root = page.locator('#example');
  switch (name) {
    case 'Table': {
      await page.evaluate(() => {
        const columns = [
          {
            key: 'product',
            title: 'Product',
            children: [
              {
                key: 'name',
                title: 'Name',
                dataIndex: 'name',
                fixed: 'left',
                width: 120,
              },
            ],
          },
          {
            key: 'group',
            title: 'Group',
            dataIndex: 'group',
            filters: [{ label: 'Even', value: 'even' }],
          },
        ];
        const dataSource = Array.from({ length: 60 }, (_, id) => ({
          id,
          name: 'Item ' + id,
          group: id % 2 ? 'odd' : 'even',
        }));
        const save = (key, value) => {
          document.documentElement.dataset[key] = JSON.stringify(value);
        };
        window.dispatchEvent(
          new CustomEvent('atelier:fixture', {
            detail: {
              columns,
              dataSource,
              rowKey: 'id',
              scrollHeight: 100,
              virtual: { rowHeight: 36 },
              mode: 'server',
              total: 60,
              rowSelection: {
                selectedRowKeys: [],
                onChange: (keys) => save('selected', keys),
              },
              expandable: {
                expandedRowRender: (row) => 'Details of ' + row.name,
              },
              onChange: (change) => save('tableChange', change),
            },
          }),
        );
      });
      await expect(root.locator('th[scope="colgroup"]')).toHaveText('Product');
      await expect(root.locator('table')).toHaveClass(/at-table--virtual/);
      expect(await root.locator('tbody tr:not(.at-table__spacer)').count()).toBeLessThan(60);
      const check = root.locator('tbody input[type="checkbox"]').first();
      await check.click({ force: true });
      await expect(page.locator('html')).toHaveAttribute('data-selected', '[0]');
      await root.locator('.at-table__expand').first().click();
      await expect(root.locator('.at-table__expanded-row')).toHaveText('Details of Item 0');
      await expect(root.locator('table')).not.toHaveClass(/at-table--virtual/);
      await root.locator('.at-table__expand').first().click();
      const filter = root.locator('thead [role="combobox"]');
      await filter.click();
      await page.getByRole('option', { name: 'Even', exact: true }).click();
      await expect(page.locator('html')).toHaveAttribute('data-table-change', /"group":"even"/);
      await root.locator('.at-table-scroll').evaluate((el) => {
        el.scrollTop = el.scrollHeight;
      });
      await expect(root.locator('tbody')).toContainText('Item 59');
      break;
    }
    case 'Tree': {
      await page.evaluate(() => {
        window.dispatchEvent(
          new CustomEvent('atelier:fixture', {
            detail: {
              treeData: Array.from({ length: 80 }, (_, i) => ({
                key: String(i),
                title: 'Node ' + i,
              })),
              virtual: { height: 110, itemHeight: 32 },
              checkable: true,
              onReorder: (_nodes, move) => {
                document.documentElement.dataset.move = JSON.stringify(move);
              },
            },
          }),
        );
      });
      const first = root.locator('[data-key="0"]');
      await first.press('End');
      const last = root.locator('[data-key="79"]');
      await expect(last).toBeFocused();
      await last.press('Alt+ArrowUp');
      await expect(page.locator('html')).toHaveAttribute(
        'data-move',
        '{"key":"79","target":"78","position":"before"}',
      );
      await setProps(page, {
        treeData: [
          {
            key: 'parent',
            title: 'Folder',
            children: [{ key: 'match', title: 'Filtered title' }],
          },
        ],
        filterValue: 'filtered',
      });
      await expect(root.locator('[data-key="parent"]')).toHaveAttribute('aria-expanded', 'true');
      await expect(root.locator('mark')).toHaveText('Filtered');
      break;
    }
    case 'Menu': {
      await setProps(page, {
        mode: 'horizontal',
        items: [
          {
            key: 'group',
            label: 'Materials',
            children: [
              { key: 'canvas', label: 'Canvas' },
              { key: 'paper', label: 'Paper' },
            ],
          },
        ],
      });
      const trigger = root.getByRole('menuitem', {
        name: 'Materials',
        exact: true,
      });
      await trigger.hover();
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
      await trigger.press('ArrowDown');
      const paper = page.getByRole('menuitem', { name: 'Paper', exact: true });
      await expect(page.getByRole('menuitem', { name: 'Canvas', exact: true })).toBeFocused();
      await page.keyboard.press('ArrowDown');
      await expect(paper).toBeFocused();
      await paper.press('Escape');
      await expect(trigger).toBeFocused();
      await expect(trigger).toHaveAttribute('aria-expanded', 'false');
      break;
    }
    case 'QRCode': {
      await page.evaluate(() =>
        window.dispatchEvent(
          new CustomEvent('atelier:fixture', {
            detail: {
              type: 'canvas',
              status: 'expired',
              onRefresh: () => {
                document.documentElement.dataset.refresh = 'requested';
              },
            },
          }),
        ),
      );
      await expect(root.locator('canvas')).toHaveJSProperty('width', 128);
      await root.getByRole('status').getByRole('button').click();
      await expect(page.locator('html')).toHaveAttribute('data-refresh', 'requested');
      break;
    }
    case 'Listy': {
      const items = Array.from({ length: 100 }, (_, i) => 'Item ' + i);
      await setProps(page, { items, height: 96, itemHeight: 32, overscan: 1 });
      const list = root.getByRole('list');
      await list.evaluate((el) => {
        el.scrollTop = el.scrollHeight;
      });
      await expect(list.getByRole('listitem').last()).toHaveText('Item 99');
      expect(await list.getByRole('listitem').count()).toBeLessThan(10);
      break;
    }
    case 'Calendar': {
      await setProps(page, {
        fullscreen: false,
        firstDayOfWeek: 0,
        weekdayLabels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        showToday: false,
      });
      await expect(root.getByRole('columnheader').first()).toHaveText('Sun');
      await expect(root.locator('.at-calendar__today')).toHaveCount(0);
      await expect(root.locator('.at-calendar')).toHaveClass(/at-calendar--card/);
      break;
    }
    case 'Carousel': {
      await setProps(page, {
        infinite: false,
        defaultCurrent: 0,
        effect: 'fade',
        dotPosition: 'left',
      });
      await expect(root.locator('.at-carousel__arrow--prev')).toBeDisabled();
      await root.getByRole('tab').first().press('ArrowDown');
      await expect(root.locator('.at-carousel__arrow--next')).toBeDisabled();
      await expect(root.locator('.at-carousel')).toHaveClass(/at-carousel--fade/);
      break;
    }
    case 'List': {
      await setProps(page, { loading: true, loadingRows: 2 });
      await expect(root.locator('.at-list__skeletons .at-list__item')).toHaveCount(2);
      await setProps(page, { dataSource: [], emptyText: 'No materials' });
      await expect(root.locator('.at-list__empty')).toHaveText('No materials');
      await setProps(page, {
        dataSource: ['a', 'b', 'c'],
        pagination: { pageSize: 1 },
      });
      // Use the size control or a supplied initial page size in a fresh mounted list for alternate page lengths.
      await expect(root.getByRole('navigation')).toBeVisible();
      break;
    }
    case 'Masonry': {
      await setProps(page, {
        columns: { 0: 1, 500: 3 },
        gap: [4, 12],
        sequential: true,
      });
      const axis = page.viewportSize().width < 500 ? 'y' : 'x';
      await expect
        .poll(
          async () => {
            const [second, third] = await Promise.all(
              [1, 2].map((i) => root.locator('.at-masonry__item').nth(i).boundingBox()),
            );
            return third[axis] - second[axis];
          },
          { message: 'Third masonry item must move to the next responsive column or row' },
        )
        .toBeGreaterThan(0);
      break;
    }
    case 'Steps': {
      await page.evaluate(() =>
        window.dispatchEvent(
          new CustomEvent('atelier:fixture', {
            detail: {
              direction: 'vertical',
              onChange: (index) => {
                document.documentElement.dataset.step = String(index);
              },
            },
          }),
        ),
      );
      await root.getByRole('button', { name: /Publish/ }).click();
      await expect(page.locator('html')).toHaveAttribute('data-step', '2');
      break;
    }
    case 'Timeline': {
      await setProps(page, { pending: 'Awaiting approval' });
      await expect(root.locator('.at-timeline__item--pending')).toHaveText('Awaiting approval');
      break;
    }
    case 'Statistic': {
      await setProps(page, {
        value: -12345.67,
        groupSeparator: ' ',
        decimalSeparator: ',',
        trend: 'down',
      });
      await expect(root.locator('.at-statistic__value')).toHaveText('-12 345,67');
      await setProps(page, { loading: true });
      await expect(root.locator('.at-statistic__skeleton')).toHaveAttribute('aria-busy', 'true');
      break;
    }
    case 'Descriptions': {
      await setProps(page, { column: 1, bordered: true });
      await expect(root.locator('.at-descriptions')).toHaveClass(/at-descriptions--bordered/);
      const styles = await root
        .locator('dl')
        .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' '));
      expect(styles).toHaveLength(1);
      break;
    }
  }
}
