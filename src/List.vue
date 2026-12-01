<script lang="ts">
export interface ListGridConfig {
  column?: number;
  gutter?: number;
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
}
export interface ListPaginationConfig {
  pageSize?: number;
  current?: number;
  defaultCurrent?: number;
  onChange?: (page: number, size: number) => void;
  position?: 'top' | 'bottom' | 'both';
  align?: 'start' | 'center' | 'end';
  showSizeChanger?: boolean;
  pageSizeOptions?: number[];
}
export interface ListProps<T> {
  dataSource: T[];
  rowKey?: keyof T | ((item: T, index: number) => string | number);
  header?: string;
  footer?: string;
  bordered?: boolean;
  split?: boolean;
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  loadingRows?: number;
  emptyText?: string;
  grid?: ListGridConfig;
  pagination?: boolean | ListPaginationConfig;
  height?: number;
}
</script>

<script setup lang="ts" generic="T">
import './styles/theme.css';
import './styles/list.css';
import { computed, onMounted, onBeforeUnmount, ref } from 'vue';
import Pagination from './Pagination.vue';
import { Empty } from './entries/empty';
import { Skeleton } from './entries/skeleton';
import { useLocale } from './locale';
const props = withDefaults(defineProps<ListProps<T>>(), { split: true, size: 'md', loadingRows: 3 });
const emit = defineEmits<{ endReached: [] }>();
const locale = useLocale(),
  root = ref<HTMLElement>(),
  width = ref(0);
let observer: ResizeObserver | undefined;
onMounted(() => {
  if (!root.value || typeof ResizeObserver === 'undefined') return;
  observer = new ResizeObserver(([entry]) => {
    width.value = entry.contentRect.width;
  });
  observer.observe(root.value);
});
onBeforeUnmount(() => observer?.disconnect());
const columns = computed(() => {
  const { column = 1, xs, sm, md, lg } = props.grid ?? {};
  const w = width.value;
  return !w
    ? column
    : w < 576
      ? (xs ?? column)
      : w < 768
        ? (sm ?? xs ?? column)
        : w < 992
          ? (md ?? sm ?? xs ?? column)
          : (lg ?? md ?? sm ?? xs ?? column);
});
const config = computed(() => (props.pagination === true ? {} : props.pagination || null));
const inner = ref(config.value?.defaultCurrent ?? 1),
  pageSize = ref(config.value?.pageSize ?? 10);
const page = computed(() => config.value?.current ?? inner.value);
const items = computed(() =>
  config.value
    ? props.dataSource.slice((page.value - 1) * pageSize.value, page.value * pageSize.value)
    : props.dataSource,
);
const position = computed(() => config.value?.position ?? 'bottom');
function change(next: number, size: number) {
  if (config.value?.current === undefined) inner.value = next;
  pageSize.value = size;
  config.value?.onChange?.(next, size);
}
function keyFor(item: T, i: number) {
  return typeof props.rowKey === 'function'
    ? props.rowKey(item, i)
    : props.rowKey
      ? String(item[props.rowKey])
      : i;
}
function scroll(event: Event) {
  const el = event.currentTarget as HTMLElement;
  if (props.height && el.scrollTop + el.clientHeight >= el.scrollHeight - 24) emit('endReached');
}
</script>

<template>
  <div
    ref="root"
    class="at-list"
    :class="[
      'at-list--' + size,
      { 'at-list--bordered': bordered, 'at-list--split': split && !grid, 'at-list--grid': grid },
    ]"
  >
    <div v-if="header || $slots.header" class="at-list__header">
      <slot name="header">{{ header }}</slot>
    </div>
    <template v-for="part in ['top', 'body', 'bottom'] as const" :key="part">
      <div
        v-if="part === 'body'"
        class="at-list__body"
        :style="height ? { maxHeight: height + 'px', overflowY: 'auto' } : undefined"
        @scroll="scroll"
      >
        <div
          v-if="loading"
          class="at-list__skeletons"
          aria-busy="true"
          :aria-label="locale.t('common.loading')"
        >
          <div v-for="n in loadingRows" :key="n" class="at-list__item">
            <Skeleton active avatar title :paragraph="{ rows: 1 }" />
          </div>
        </div>
        <div v-else-if="items.length === 0" class="at-list__empty">
          <slot name="empty"><Empty :description="emptyText ?? locale.t('common.noData')" /></slot>
        </div>
        <ul
          v-else
          class="at-list__items"
          :class="{ 'at-list__items--grid': grid }"
          :style="
            grid
              ? {
                  gridTemplateColumns: 'repeat(' + columns + ', minmax(0, 1fr))',
                  gap: (grid.gutter ?? 16) + 'px',
                }
              : undefined
          "
        >
          <li v-for="(item, i) in items" :key="keyFor(item, i)" class="at-list__cell">
            <slot name="item" :item="item" :index="i">{{ item }}</slot>
          </li>
        </ul>
      </div>
      <div
        v-else-if="config && dataSource.length && (position === 'both' || part === position)"
        class="at-list__pagination"
        :class="'at-list__pagination--' + (config.align ?? 'end')"
      >
        <Pagination
          :current="page"
          :page-size="pageSize"
          :total="dataSource.length"
          :show-size-changer="config.showSizeChanger"
          :page-size-options="config.pageSizeOptions"
          @change="change"
        />
      </div>
    </template>
    <div v-if="footer || $slots.footer" class="at-list__footer">
      <slot name="footer">{{ footer }}</slot>
    </div>
  </div>
</template>
