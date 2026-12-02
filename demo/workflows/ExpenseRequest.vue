<script setup lang="ts">
import { computed, ref } from 'vue';
import { Alert } from 'atelier-ui-vue/alert';
import { Button } from 'atelier-ui-vue/button';
import { Input } from 'atelier-ui-vue/input';
import { InputNumber } from 'atelier-ui-vue/input-number';
import { useLocale } from 'atelier-ui-vue/locale';
import { Modal } from 'atelier-ui-vue/modal';
import { Select } from 'atelier-ui-vue/select';

const locale = useLocale();
const tr = (zh: string, en: string) => (locale.locale.startsWith('en') ? en : zh);
type Expense = { payee: string; amount: number | null; category: string };
const saved = ref<Expense>({ payee: 'Paper & Ink', amount: 180, category: 'supplies' });
const draft = ref({ ...saved.value });
const reviewing = ref(false);
const attempted = ref(false);
const justSaved = ref(false);
const categories = computed(() => [
  { value: 'supplies', label: tr('办公用品', 'Office supplies') },
  { value: 'travel', label: tr('差旅', 'Travel') },
  { value: 'training', label: tr('培训', 'Training') },
]);
const fields = computed(
  () =>
    [
      { key: 'payee', label: tr('收款方', 'Payee') },
      { key: 'amount', label: tr('金额（人民币）', 'Amount (CNY)') },
      { key: 'category', label: tr('费用类别', 'Category') },
    ] as const,
);
const changes = computed(() => fields.value.filter(({ key }) => saved.value[key] !== draft.value[key]));
const payeeError = computed(() => (!draft.value.payee.trim() ? tr('请输入收款方', 'Enter a payee') : ''));
const amountError = computed(() =>
  draft.value.amount === null || draft.value.amount <= 0
    ? tr('金额须大于零', 'Enter an amount above zero')
    : '',
);
function display(expense: Expense, key: keyof Expense) {
  if (key === 'amount')
    return new Intl.NumberFormat(locale.formatLocale, { style: 'currency', currency: 'CNY' }).format(
      expense.amount ?? 0,
    );
  if (key === 'category') return categories.value.find((option) => option.value === expense.category)?.label;
  return expense.payee;
}
function discard() {
  draft.value = { ...saved.value };
  attempted.value = false;
  justSaved.value = false;
}
function review() {
  attempted.value = true;
  draft.value.payee = draft.value.payee.trim();
  if (changes.value.length && !payeeError.value && !amountError.value) reviewing.value = true;
}
function save() {
  saved.value = { ...draft.value };
  reviewing.value = false;
  attempted.value = false;
  justSaved.value = true;
}
</script>

<template>
  <div class="expense">
    <div class="expense__record">
      <div>
        <small>{{ tr('已保存的申请', 'Saved request') }} · EXP-1042</small><strong>{{ saved.payee }}</strong>
      </div>
      <div>
        <small>{{ display(saved, 'category') }}</small
        ><strong>{{ display(saved, 'amount') }}</strong>
      </div>
    </div>
    <form class="expense__form" novalidate @submit.prevent="review">
      <Input
        v-model="draft.payee"
        :label="fields[0].label"
        :hint="tr('与发票名称一致', 'Use the name on the invoice')"
        :error="attempted ? payeeError : ''"
      />
      <InputNumber
        v-model="draft.amount"
        :precision="2"
        :step="1"
        :label="fields[1].label"
        :hint="tr('填写含税金额', 'Include tax')"
        :error="attempted ? amountError : ''"
      />
      <Select
        :model-value="draft.category"
        :options="categories"
        :label="fields[2].label"
        @change="(value) => (draft.category = String(value))"
      />
      <div class="expense__actions">
        <Button type="submit" variant="primary">{{ tr('核对修改', 'Review changes') }}</Button>
        <Button :disabled="!changes.length" @click="discard">{{ tr('撤销修改', 'Discard changes') }}</Button>
      </div>
    </form>
    <Alert
      v-if="justSaved && !changes.length"
      variant="success"
      :title="tr('费用申请已保存', 'Expense request saved')"
    />
    <span v-else role="status" class="expense__status">
      {{
        changes.length
          ? tr('待保存的修改', 'Unsaved changes') + ' · ' + changes.length
          : tr('当前没有待保存的修改', 'No unsaved changes')
      }}
    </span>
    <Modal
      v-model:open="reviewing"
      width="min(520px, calc(100vw - 32px))"
      :title="tr('确认费用变更', 'Confirm expense changes')"
      :ok-text="tr('确认保存', 'Save changes')"
      :cancel-text="tr('返回编辑', 'Back to editing')"
      @ok="save"
    >
      <dl class="expense__changes">
        <div v-for="field in changes" :key="field.key">
          <dt>{{ field.label }}</dt>
          <dd>
            <del>{{ display(saved, field.key) }}</del
            ><span aria-hidden="true"> → </span><strong>{{ display(draft, field.key) }}</strong>
          </dd>
        </div>
      </dl>
    </Modal>
  </div>
</template>

<style scoped>
.expense,
.expense__form {
  display: grid;
  gap: var(--at-space-4);
}
.expense__record {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--at-space-3);
  background: var(--at-color-surface-muted);
  border-radius: var(--at-radius-md);
  padding: var(--at-space-4);
}
.expense__record > div {
  display: grid;
  gap: var(--at-space-1);
  min-width: 0;
  overflow-wrap: anywhere;
}
.expense__record small,
.expense__status,
.expense__changes del {
  color: var(--at-color-subtle);
}
.expense__record small,
.expense__status {
  font-size: var(--at-font-size-sm);
}
.expense__form {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.expense__form > :first-child,
.expense__actions {
  grid-column: 1 / -1;
}
.expense__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--at-space-2);
}
.expense__changes {
  display: grid;
  gap: var(--at-space-3);
  margin: 0;
}
.expense__changes dd {
  margin: 0;
  overflow-wrap: anywhere;
}
.expense__changes dt {
  margin-bottom: var(--at-space-1);
  color: var(--at-color-subtle);
}
@media (max-width: 560px) {
  .expense__form {
    grid-template-columns: 1fr;
  }
}
</style>
