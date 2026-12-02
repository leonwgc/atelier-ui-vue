<script setup lang="ts">
import { computed, ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Empty } from 'atelier-ui-vue/empty';
import { Input } from 'atelier-ui-vue/input';
import { useLocale } from 'atelier-ui-vue/locale';
import { Progress } from 'atelier-ui-vue/progress';
import { Select } from 'atelier-ui-vue/select';
import { Tag } from 'atelier-ui-vue/tag';

const locale = useLocale();
const tr = (zh: string, en: string) => (locale.locale.startsWith('en') ? en : zh);
type Status = 'todo' | 'active' | 'done';
type Task = { id: string; zh: string; en: string; owner: string; status: Status };
const tasks = ref<Task[]>([
  { id: 'REL-24', zh: '检查移动端导航', en: 'Check mobile navigation', owner: 'Mina', status: 'active' },
  { id: 'REL-25', zh: '校对发布说明', en: 'Proofread release notes', owner: 'Alex', status: 'todo' },
  { id: 'REL-26', zh: '验证升级流程', en: 'Verify the upgrade flow', owner: 'Mina', status: 'todo' },
  { id: 'REL-27', zh: '核对翻译文案', en: 'Review translations', owner: 'Leo', status: 'done' },
]);
const query = ref('');
const filter = ref('all');
const statuses = computed(() => ({
  todo: tr('待处理', 'To do'),
  active: tr('进行中', 'In progress'),
  done: tr('已完成', 'Done'),
}));
const options = computed(() => [
  { value: 'all', label: tr('全部状态', 'All statuses') },
  ...Object.entries(statuses.value).map(([value, label]) => ({ value, label })),
]);
const filtered = computed(() => {
  const search = query.value.trim().toLocaleLowerCase();
  return tasks.value.filter(
    (task) =>
      (filter.value === 'all' || task.status === filter.value) &&
      [task.id, task.zh, task.en, task.owner].some((value) => value.toLocaleLowerCase().includes(search)),
  );
});
const complete = computed(() => tasks.value.filter((task) => task.status === 'done').length);
const next: Record<Status, Status> = { todo: 'active', active: 'done', done: 'todo' };
const actions = computed(() => ({
  todo: tr('开始', 'Start'),
  active: tr('完成', 'Complete'),
  done: tr('重新打开', 'Reopen'),
}));
const variants = { todo: 'neutral', active: 'primary', done: 'success' } as const;
function clearFilters() {
  query.value = '';
  filter.value = 'all';
}
</script>

<template>
  <div class="release">
    <div class="release__progress">
      <strong>{{ tr('发布进度', 'Release progress') }}</strong>
      <span role="status">{{ tr('已完成', 'Completed') }} {{ complete }} / {{ tasks.length }}</span>
      <Progress
        :percent="(complete / tasks.length) * 100"
        :show-info="false"
        :label="tr('发布进度', 'Release progress')"
      />
    </div>
    <div class="release__filters">
      <Input
        v-model="query"
        clearable
        :label="tr('查找任务', 'Find tasks')"
        :placeholder="tr('任务、编号或负责人', 'Task, ID or owner')"
      />
      <Select
        :model-value="filter"
        :options="options"
        :label="tr('任务状态', 'Task status')"
        @change="(value) => (filter = String(value))"
      />
    </div>
    <ul v-if="filtered.length" class="release__list">
      <li v-for="task in filtered" :key="task.id">
        <div class="release__name">
          <strong>{{ tr(task.zh, task.en) }}</strong>
          <small>{{ task.id }} · {{ task.owner }}</small>
        </div>
        <Tag :variant="variants[task.status]">{{ statuses[task.status] }}</Tag>
        <Button
          size="sm"
          :aria-label="actions[task.status] + ' · ' + tr(task.zh, task.en)"
          @click="task.status = next[task.status]"
        >
          {{ actions[task.status] }}
        </Button>
      </li>
    </ul>
    <Empty v-else :description="tr('没有符合条件的任务', 'No matching tasks')">
      <Button size="sm" @click="clearFilters">{{ tr('清除筛选', 'Clear filters') }}</Button>
    </Empty>
  </div>
</template>

<style scoped>
.release {
  display: grid;
  gap: var(--at-space-4);
}
.release__progress,
.release__filters {
  display: grid;
  gap: var(--at-space-2) var(--at-space-3);
}
.release__progress {
  grid-template-columns: 1fr auto;
  align-items: center;
}
.release__progress > .at-progress {
  grid-column: 1 / -1;
}
.release__progress span,
.release__name small {
  color: var(--at-color-subtle);
}
.release__filters {
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
}
.release__list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.release__list li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: var(--at-space-3);
  padding-block: var(--at-space-3);
  border-top: 1px solid var(--at-color-border);
}
.release__name {
  display: grid;
  gap: var(--at-space-1);
  overflow-wrap: anywhere;
}
.release__name small {
  font-size: var(--at-font-size-sm);
}
@media (max-width: 560px) {
  .release__filters {
    grid-template-columns: 1fr;
  }
  .release__list li {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--at-space-2);
  }
  .release__name {
    grid-column: 1 / -1;
  }
  .release__list .at-tag {
    justify-self: start;
  }
}
</style>
