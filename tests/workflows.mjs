import { readFile } from 'node:fs/promises';
import { expect } from '@playwright/test';

export async function verifyWorkflows(page, profile) {
  const tr = (zh, en) => (profile.locale === 'en-US' ? en : zh);
  const section = (name) => page.getByRole('region', { name, exact: true });
  const release = section(tr('发布任务清单', 'Release checklist'));
  const expense = section(tr('费用申请', 'Expense request'));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(tr('业务场景', 'Workflows'));

  async function checkSource(region, file) {
    const source = await readFile(new URL('../demo/workflows/' + file + '.vue', import.meta.url), 'utf8');
    await region.getByRole('button', { name: tr('查看源码', 'View source') }).click();
    const code = region.locator('pre code');
    await expect.poll(() => code.textContent()).toBe(source);
    await region.getByRole('button', { name: tr('复制代码', 'Copy code') }).click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(source);
  }

  const find = release.getByLabel(tr('查找任务', 'Find tasks'));
  const progress = release.getByRole('progressbar');
  await find.fill('Mina');
  await expect(release.getByRole('listitem')).toHaveCount(2);
  await release.getByRole('combobox').click();
  await page.getByRole('option', { name: tr('进行中', 'In progress'), exact: true }).click();
  await expect(release.getByRole('listitem')).toHaveCount(1);
  await release
    .getByRole('button', { name: tr('完成 · 检查移动端导航', 'Complete · Check mobile navigation') })
    .click();
  await expect(progress).toHaveAttribute('aria-valuenow', '50');
  await release.getByRole('button', { name: tr('清除筛选', 'Clear filters') }).click();
  await expect(find).toHaveValue('');
  await expect(release.getByRole('listitem')).toHaveCount(4);
  await checkSource(release, 'ReleaseChecklist');
  await release.getByRole('button', { name: tr('重置示例', 'Reset example') }).click();
  await expect(progress).toHaveAttribute('aria-valuenow', '25');
  await expect(release.locator('pre')).toBeVisible();

  const payee = expense.getByLabel(tr('收款方', 'Payee'), { exact: true });
  const amount = expense.getByRole('spinbutton');
  const review = expense.getByRole('button', { name: tr('核对修改', 'Review changes') });
  const saved = expense.locator('.expense__record');
  await payee.fill('');
  await amount.fill('0');
  await review.click();
  await expect(payee).toHaveAttribute('aria-invalid', 'true');
  await expect(amount).toHaveAttribute('aria-invalid', 'true');
  await payee.fill('Studio One');
  await amount.fill('215.25');
  await expense.getByRole('combobox').click();
  await page.getByRole('option', { name: tr('差旅', 'Travel'), exact: true }).click();
  await review.click();
  const dialog = page.getByRole('dialog', { name: tr('确认费用变更', 'Confirm expense changes') });
  await expect(dialog.locator('dt')).toHaveCount(3);
  await expect
    .poll(() =>
      dialog.evaluate((node) => {
        const bounds = node.getBoundingClientRect();
        return (
          bounds.left >= 0 &&
          bounds.right <= window.innerWidth &&
          bounds.top >= 0 &&
          bounds.bottom <= window.innerHeight
        );
      }),
    )
    .toBe(true);
  await expect(dialog).toContainText('215.25');
  await dialog.getByRole('button', { name: tr('返回编辑', 'Back to editing') }).click();
  await expect(saved).toContainText('Paper & Ink');
  await expect(payee).toHaveValue('Studio One');
  await review.click();
  await dialog.getByRole('button', { name: tr('确认保存', 'Save changes') }).click();
  await expect(saved).toContainText('Studio One');
  await expect(saved).toContainText('215.25');
  await expect(saved).toContainText(tr('差旅', 'Travel'));
  await expect(expense.getByText(tr('费用申请已保存', 'Expense request saved'))).toBeVisible();
  await payee.fill('Discard me');
  await expense.getByRole('button', { name: tr('撤销修改', 'Discard changes') }).click();
  await expect(payee).toHaveValue('Studio One');
  await checkSource(expense, 'ExpenseRequest');
  await expense.getByRole('button', { name: tr('重置示例', 'Reset example') }).click();
  await expect(saved).toContainText('Paper & Ink');
  await expect(expense.locator('pre')).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
    .toBe(true);
}
