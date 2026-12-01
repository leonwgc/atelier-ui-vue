<script lang="ts">
export interface PaginationProps {
  current: number;
  pageSize: number;
  total: number;
  pageSizeOptions?: number[];
  showSizeChanger?: boolean;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/pagination.css';
import { computed } from 'vue';
import { Button } from './entries/button';
import PageSizeSelect from './internal/PageSizeSelect.vue';
import { useLocale } from './locale';
const props = withDefaults(defineProps<PaginationProps>(), { pageSizeOptions: () => [10, 20, 50] });
const emit = defineEmits<{
  change: [number, number];
  'update:current': [number];
  'update:pageSize': [number];
}>();
const locale = useLocale();
const pages = computed(() => Math.max(1, Math.ceil(props.total / Math.max(1, props.pageSize))));
const page = computed(() => Math.min(Math.max(1, props.current), pages.value));
const numbers = computed(() =>
  Array.from(
    { length: Math.min(5, pages.value) },
    (_, i) => Math.max(1, Math.min(page.value - 2, pages.value - 4)) + i,
  ),
);
function change(n: number, size: number) {
  emit('update:current', n);
  emit('update:pageSize', size);
  emit('change', n, size);
}
</script>

<template>
  <nav class="at-pagination" :aria-label="locale.t('pagination.label')">
    <span class="at-pagination__total">{{ locale.t('pagination.total', { total }) }}</span>
    <PageSizeSelect
      v-if="showSizeChanger"
      :value="pageSize"
      :options="pageSizeOptions"
      @change="(size) => change(1, size)"
    />
    <Button
      size="sm"
      :aria-label="locale.t('common.previous')"
      :disabled="page <= 1"
      @click="change(page - 1, pageSize)"
      >{{ locale.t('common.previous') }}</Button
    >
    <Button
      v-for="n in numbers"
      :key="n"
      size="sm"
      :aria-label="locale.t('pagination.page', { page: n })"
      :aria-current="page === n ? 'page' : undefined"
      :class="{ 'at-pagination__page--active': page === n }"
      @click="change(n, pageSize)"
      >{{ n }}</Button
    >
    <span v-if="pages > 5" aria-hidden="true">…</span>
    <Button
      size="sm"
      :aria-label="locale.t('common.next')"
      :disabled="page >= pages"
      @click="change(page + 1, pageSize)"
      >{{ locale.t('common.next') }}</Button
    >
  </nav>
</template>
