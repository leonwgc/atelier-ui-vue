<script setup lang="ts">
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import WorkflowExample from './workflows/WorkflowExample.vue';
import ReleaseChecklist from './workflows/ReleaseChecklist.vue';
import releaseSource from './workflows/ReleaseChecklist.vue?raw';
import ExpenseRequest from './workflows/ExpenseRequest.vue';
import expenseSource from './workflows/ExpenseRequest.vue?raw';

const props = defineProps<{ english: boolean }>();
const tr = (zh: string, en: string) => (props.english ? en : zh);
</script>

<template>
  <h1>{{ tr('业务场景', 'Workflows') }}</h1>
  <ConfigProvider :locale="english ? 'en-US' : 'zh-CN'">
    <div class="workflows">
      <WorkflowExample
        id="release-checklist"
        :title="tr('发布任务清单', 'Release checklist')"
        :description="
          tr(
            '按状态、任务或负责人筛选清单，更新任务并跟踪发布进度。',
            'Filter by status, task or owner, then update a task to track release progress.',
          )
        "
        :english="english"
        :source="releaseSource"
        ><ReleaseChecklist
      /></WorkflowExample>
      <WorkflowExample
        id="expense-request"
        :title="tr('费用申请', 'Expense request')"
        :description="
          tr(
            '修改收款方、金额或类别，在保存前核对费用变更。',
            'Edit the payee, amount or category and review the changes before saving.',
          )
        "
        :english="english"
        :source="expenseSource"
        ><ExpenseRequest
      /></WorkflowExample>
    </div>
  </ConfigProvider>
</template>

<style scoped>
.workflows {
  display: grid;
  gap: var(--at-space-5);
  min-width: 0;
}
</style>
