<script lang="ts">
import type { TdHTMLAttributes, CSSProperties } from 'vue';
type Key = string | number;
export interface TableFilterOption {
  label: string;
  value: string;
}
export interface TableColumn<T> {
  key: string;
  title: string | number;
  dataIndex?: keyof T | string;
  children?: TableColumn<T>[];
  /** Return a zero span to omit cells covered by a preceding row or column. */
  onCell?: (
    record: T,
    index: number,
  ) => TdHTMLAttributes & { rowSpan?: number; colSpan?: number; style?: CSSProperties };
  width?: number | string;
  align?: 'left' | 'center' | 'right';
  /** Pins the column while scrolling horizontally; a numeric `width` is needed to stack several pinned columns. */
  fixed?: 'left' | 'right';
  render?: (value: unknown, record: T, index: number) => string | number;
  sorter?: boolean | ((left: T, right: T) => number);
  filters?: TableFilterOption[];
  onFilter?: (value: string, record: T) => boolean;
}
export interface TableChange {
  page: number;
  pageSize: number;
  sort?: { key: string; direction: 'asc' | 'desc' };
  filters: Record<string, string>;
}
export interface TableExpandable<T> {
  expandedRowRender?: (record: T, index: number) => string | number;
  rowExpandable?: (record: T) => boolean;
  expandedRowKeys?: Key[];
  defaultExpandedRowKeys?: Key[];
  onExpandedRowsChange?: (keys: Key[]) => void;
}
export interface TableProps<T extends Record<string, unknown>> {
  columns: TableColumn<T>[];
  scrollHeight?: number | string;
  /** Window fixed-height rows. Expanded details and cell spans use the full page layout. */
  virtual?: boolean | { rowHeight: number };
  dataSource: T[];
  rowKey: keyof T | ((record: T) => Key);
  loading?: boolean;
  emptyText?: string | number;
  mode?: 'client' | 'server';
  pageSize?: number;
  currentPage?: number;
  total?: number;
  pageSizeOptions?: number[];
  rowSelection?: {
    selectedRowKeys: Key[];
    onChange: (keys: Key[], rows: T[]) => void;
  };
  expandable?: TableExpandable<T>;
}
</script>

<script setup lang="ts" generic="T extends Record<string, unknown>">
import './styles/theme.css';
import './styles/table.css';
import { computed, ref, watchEffect } from 'vue';
import { useLocale } from './locale';
import { visibleRowRange } from './internal/virtual';
import { length, dataId, useDataState } from './internal/data-state';
import PageSizeSelect from './internal/PageSizeSelect.vue';
import { Button } from './entries/button';
import { Select } from './entries/select';
import { Checkbox } from './entries/checkbox';
const props = withDefaults(defineProps<TableProps<T>>(), {
  mode: 'client',
  pageSize: 8,
  pageSizeOptions: () => [8, 16, 32],
});
const emit = defineEmits<{
  change: [TableChange];
  'update:currentPage': [number];
  'update:pageSize': [number];
}>();
const locale = useLocale(),
  id = dataId('table');
function columnLayout<Row>(definitions: TableColumn<Row>[]) {
  const leaves: TableColumn<Row>[] = [];
  const headers: { column: TableColumn<Row>; index: number; span: number }[][] = [];
  function visit(column: TableColumn<Row>, level: number, fixed?: TableColumn<Row>['fixed']) {
    const index = leaves.length;
    const entry = { column, index, span: 1 };
    (headers[level] ??= []).push(entry);
    if (column.children?.length) {
      column.children.forEach((child) => visit(child, level + 1, column.fixed ?? fixed));
      entry.span = leaves.length - index;
    } else {
      if (fixed && !column.fixed) entry.column = { ...column, fixed };
      leaves.push(entry.column);
    }
  }
  definitions.forEach((column) => visit(column, 0));
  return { leaves, headers };
}

const layout = computed(() => columnLayout(props.columns));
const columns = computed(() => layout.value.leaves),
  headers = computed(() => layout.value.headers);
const expanded = useDataState<Key[]>(
  () => props.expandable?.expandedRowKeys,
  props.expandable?.defaultExpandedRowKeys ?? [],
  (keys) => props.expandable?.onExpandedRowsChange?.(keys),
);
const leading = computed(() => Number(!!props.expandable) + Number(!!props.rowSelection));
const fixedLeft = computed(() => columns.value.some((c) => c.fixed === 'left'));
const leadingClass = computed(() => (fixedLeft.value ? 'at-table__fixed at-table__fixed--left' : undefined));
function leadingStyle(n: number): CSSProperties | undefined {
  return fixedLeft.value ? { position: 'sticky', left: n * 44 + 'px' } : undefined;
}
function fixedStyle(column: TableColumn<T>, i: number): CSSProperties {
  const style: CSSProperties = { textAlign: column.align };
  const side = column.fixed;
  if (!side) return style;
  const before = side === 'left',
    range = before ? columns.value.slice(0, i) : columns.value.slice(i + 1);
  const offset = range.reduce(
    (sum, c) => sum + (c.fixed === side && typeof c.width === 'number' ? c.width : 0),
    before ? leading.value * 44 : 0,
  );
  return { ...style, position: 'sticky', [side]: offset + 'px' };
}
function fixedClass(c: TableColumn<T>, i: number) {
  if (!c.fixed) return undefined;
  const sides = columns.value.map((col) => col.fixed);
  return [
    'at-table__fixed',
    'at-table__fixed--' + c.fixed,
    {
      'at-table__fixed--edge':
        i === (c.fixed === 'left' ? sides.lastIndexOf('left') : sides.indexOf('right')),
    },
  ];
}
const inner = ref(1),
  activeSize = ref(props.pageSize),
  sort = ref<TableChange['sort']>(),
  filters = ref<Record<string, string>>({});
const page = computed(() => props.currentPage ?? inner.value);
const keyFor = (record: T): Key =>
  typeof props.rowKey === 'function' ? props.rowKey(record) : (record[props.rowKey] as Key);
const rows = computed(() => {
  if (props.mode === 'server') return props.dataSource;
  let data = [...props.dataSource];
  for (const [key, value] of Object.entries(filters.value)) {
    const col = columns.value.find((c) => c.key === key);
    if (value && col)
      data = data.filter(
        (r) => col.onFilter?.(value, r) ?? String(r[col.dataIndex as keyof T] ?? '') === value,
      );
  }
  const order = sort.value;
  if (order) {
    const col = columns.value.find((c) => c.key === order.key);
    data.sort((a, b) => {
      const k = col?.dataIndex as keyof T;
      const diff =
        typeof col?.sorter === 'function'
          ? col.sorter(a, b)
          : String(a[k] ?? '').localeCompare(String(b[k] ?? ''), locale.formatLocale, { numeric: true });
      return order.direction === 'asc' ? diff : -diff;
    });
  }
  return data;
});
const totalRows = computed(() =>
  props.mode === 'server' ? (props.total ?? props.dataSource.length) : rows.value.length,
);
const pages = computed(() => Math.max(1, Math.ceil(totalRows.value / activeSize.value)));
const visible = computed(() =>
  props.mode === 'server'
    ? rows.value
    : rows.value.slice((page.value - 1) * activeSize.value, page.value * activeSize.value),
);
const windowed = computed(
  () => !!props.virtual && !columns.value.some((c) => c.onCell) && !expanded.value.length && !props.loading,
);
const rowHeight = computed(() =>
  Math.max(24, (typeof props.virtual === 'object' ? props.virtual.rowHeight : 48) || 48),
);
const maxHeight = computed(() => props.scrollHeight ?? (props.virtual ? 320 : undefined));
const viewport = ref<HTMLElement>(),
  viewportHeight = ref(320),
  top = ref(0);
watchEffect((cleanup) => {
  const el = viewport.value;
  if (!el || !windowed.value) return;
  function measure() {
    viewportHeight.value = el!.clientHeight;
    top.value = el!.scrollTop;
  }
  measure();
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    cleanup(() => ro.disconnect());
  }
});
const range = computed(() =>
  windowed.value
    ? visibleRowRange(visible.value.length, top.value, viewportHeight.value, rowHeight.value)
    : { start: 0, end: visible.value.length },
);
const rendered = computed(() =>
  visible.value.slice(range.value.start, range.value.end).map((record, i) => {
    const index = range.value.start + i,
      key = keyFor(record);
    const canExpand = !!props.expandable && (props.expandable.rowExpandable?.(record) ?? true);
    const cells = columns.value
      .map((col, ci) => ({
        col,
        ci,
        attrs: col.onCell?.(record, index),
        value: col.dataIndex ? record[col.dataIndex as keyof T] : undefined,
      }))
      .filter((c) => ![c.attrs?.rowSpan, c.attrs?.colSpan, c.attrs?.rowspan, c.attrs?.colspan].includes(0));
    return {
      record,
      key,
      index,
      cells,
      canExpand,
      open: canExpand && expanded.value.includes(key),
      panelId: id + '-expanded-' + index,
    };
  }),
);
const selected = computed(() => props.rowSelection?.selectedRowKeys ?? []);
const all = computed(
  () => visible.value.length > 0 && visible.value.every((r) => selected.value.includes(keyFor(r))),
);
const some = computed(() => !all.value && visible.value.some((r) => selected.value.includes(keyFor(r))));
function select(keys: Key[]) {
  props.rowSelection?.onChange(
    keys,
    props.dataSource.filter((r) => keys.includes(keyFor(r))),
  );
}
function selectPage(checked: boolean) {
  const keys = visible.value.map(keyFor);
  select(
    checked ? [...new Set([...selected.value, ...keys])] : selected.value.filter((k) => !keys.includes(k)),
  );
}
function change(n: number, size = activeSize.value) {
  inner.value = n;
  activeSize.value = size;
  emit('update:currentPage', n);
  emit('update:pageSize', size);
  emit('change', { page: n, pageSize: size, sort: sort.value, filters: filters.value });
}
function sortBy(key: string) {
  sort.value = { key, direction: sort.value?.key === key && sort.value.direction === 'asc' ? 'desc' : 'asc' };
  change(1);
}
function filter(key: string, value: unknown) {
  if (typeof value === 'string') {
    filters.value = { ...filters.value, [key]: value };
    change(1);
  }
}
</script>

<template>
  <div class="at-table-shell">
    <div
      ref="viewport"
      class="at-table-scroll"
      :class="{ 'at-table-scroll--bounded': maxHeight != null }"
      :style="{ maxHeight: maxHeight == null ? undefined : length(maxHeight) }"
      @scroll="top = viewport?.scrollTop ?? 0"
    >
      <table
        class="at-table"
        :class="{ 'at-table--virtual': windowed }"
        :aria-rowcount="windowed ? visible.length + headers.length : undefined"
        :style="windowed ? { '--at-table-row-height': rowHeight + 'px' } : undefined"
      >
        <thead>
          <tr v-for="(cells, depth) in headers" :key="depth">
            <th
              v-if="depth === 0 && expandable"
              :rowspan="headers.length"
              class="at-table__selection"
              :class="leadingClass"
              :style="leadingStyle(0)"
            >
              <span class="at-table__sr">{{ locale.t('table.expand') }}</span>
            </th>
            <th
              v-if="depth === 0 && rowSelection"
              :rowspan="headers.length"
              class="at-table__selection"
              :class="leadingClass"
              :style="leadingStyle(expandable ? 1 : 0)"
            >
              <Checkbox
                :aria-label="locale.t('table.selectAll')"
                :model-value="all"
                :indeterminate="some"
                @update:model-value="selectPage"
              />
            </th>
            <template v-for="{ column, index, span } in cells" :key="column.key">
              <th
                v-if="column.children?.length"
                scope="colgroup"
                :colspan="span"
                :style="{ textAlign: column.align }"
              >
                <slot name="header" :column="column">{{ column.title }}</slot>
              </th>
              <th
                v-else
                scope="col"
                :rowspan="headers.length - depth"
                :class="fixedClass(column, index)"
                :style="[
                  fixedStyle(column, index),
                  { width: column.width == null ? undefined : length(column.width) },
                ]"
              >
                <div class="at-table__heading">
                  <span
                    ><slot name="header" :column="column">{{ column.title }}</slot></span
                  >
                  <button
                    v-if="column.sorter"
                    type="button"
                    class="at-table__sort"
                    :aria-label="locale.t('table.sort', { title: String(column.title) })"
                    @click="sortBy(column.key)"
                  >
                    ↕
                  </button>
                  <Select
                    v-if="column.filters?.length"
                    class="at-table__filter"
                    size="sm"
                    :aria-label="locale.t('table.filter', { title: String(column.title) })"
                    :options="[
                      { label: locale.t('table.all'), value: '' },
                      ...column.filters.filter((o) => o.value !== ''),
                    ]"
                    :model-value="filters[column.key] ?? ''"
                    :popup-match-select-width="false"
                    @change="(v: unknown) => filter(column.key, v)"
                  />
                </div>
              </th>
            </template>
          </tr>
        </thead>
        <tbody>
          <tr v-if="range.start" aria-hidden="true" class="at-table__spacer">
            <td :colspan="columns.length + leading" :style="{ height: range.start * rowHeight + 'px' }" />
          </tr>
          <tr v-if="loading || !visible.length">
            <td :colspan="columns.length + leading">
              <div class="at-table__status">
                <template v-if="loading"><span class="at-spinner" />{{ locale.t('table.loading') }}</template>
                <slot v-else name="empty">{{ emptyText ?? locale.t('common.noData') }}</slot>
              </div>
            </td>
          </tr>
          <template
            v-else
            v-for="{ record, key, index, cells, canExpand, open, panelId } in rendered"
            :key="key"
          >
            <tr :aria-rowindex="windowed ? headers.length + index + 1 : undefined">
              <td
                v-if="expandable"
                class="at-table__selection"
                :class="leadingClass"
                :style="leadingStyle(0)"
              >
                <button
                  v-if="canExpand"
                  type="button"
                  class="at-table__expand"
                  :aria-expanded="open"
                  :aria-controls="open ? panelId : undefined"
                  :aria-label="locale.t(open ? 'table.collapseRow' : 'table.expandRow', { row: index + 1 })"
                  @click="expanded = open ? expanded.filter((k) => k !== key) : [...expanded, key]"
                >
                  ›
                </button>
              </td>
              <td
                v-if="rowSelection"
                class="at-table__selection"
                :class="leadingClass"
                :style="leadingStyle(expandable ? 1 : 0)"
              >
                <Checkbox
                  :aria-label="locale.t('table.selectRow', { row: index + 1 })"
                  :model-value="selected.includes(key)"
                  @update:model-value="
                    (v: boolean) => select(v ? [...selected, key] : selected.filter((k) => k !== key))
                  "
                />
              </td>
              <td
                v-for="{ col, ci, attrs, value } in cells"
                :key="col.key"
                v-bind="attrs"
                :class="fixedClass(col, ci)"
                :style="[fixedStyle(col, ci), attrs?.style]"
              >
                <div v-if="windowed" class="at-table__window-cell">
                  <slot name="cell" :column="col" :record="record" :value="value" :index="index">{{
                    col.render?.(value, record, index) ?? String(value ?? '')
                  }}</slot>
                </div>
                <slot v-else name="cell" :column="col" :record="record" :value="value" :index="index">{{
                  col.render?.(value, record, index) ?? String(value ?? '')
                }}</slot>
              </td>
            </tr>
            <tr v-if="open" class="at-table__expanded-row">
              <td :id="panelId" :colspan="columns.length + leading">
                <slot name="expandedRow" :record="record" :index="index">{{
                  expandable?.expandedRowRender?.(record, index)
                }}</slot>
              </td>
            </tr>
          </template>
          <tr v-if="visible.length > range.end" aria-hidden="true" class="at-table__spacer">
            <td
              :colspan="columns.length + leading"
              :style="{ height: (visible.length - range.end) * rowHeight + 'px' }"
            />
          </tr>
        </tbody>
      </table>
    </div>
    <div class="at-table__pagination">
      <span>{{ locale.t('pagination.total', { total: totalRows }) }}</span>
      <div class="at-table__page-controls">
        <PageSizeSelect :value="activeSize" :options="pageSizeOptions" @change="(size) => change(1, size)" />
        <div class="at-table__page-links">
          <Button size="sm" :disabled="page <= 1" @click="change(page - 1)">{{
            locale.t('common.previous')
          }}</Button>
          <span class="at-table__page">{{ page }} / {{ pages }}</span
          ><Button size="sm" :disabled="page >= pages" @click="change(page + 1)">{{
            locale.t('common.next')
          }}</Button>
        </div>
      </div>
    </div>
  </div>
</template>
