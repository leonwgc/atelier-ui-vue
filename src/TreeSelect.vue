<script setup lang="ts">
import './styles/theme.css';
import { ref, computed, watch, nextTick } from 'vue';
import { useLocale } from './locale';
import { useInputModel, useFieldId, nextEnabled, type PopupFieldProps } from './internal/input-state';
import InputPicker from './internal/InputPicker.vue';
import InputGlyph from './internal/InputGlyph.vue';
import { visibleRowRange } from './internal/virtual';
import SelectorTag from './internal/SelectorTag.vue';
import InputHighlight from './internal/InputHighlight.vue';
import type { TreeSelectNode as Node, TreeSelectValue as Value } from './internal/select-types';
import './styles/tree-select.css';
interface Row {
  node: Node;
  depth: number;
  parent?: string;
}
const p = withDefaults(
  defineProps<
    PopupFieldProps & {
      treeData: Node[];
      modelValue?: Value;
      defaultValue?: Value;
      multiple?: boolean;
      treeCheckable?: boolean;
      showSearch?: boolean;
      treeDefaultExpandAll?: boolean;
      treeDefaultExpandedKeys?: string[];
      virtual?: boolean | { height: number; itemHeight?: number };
      notFoundContent?: string;
      maxTagCount?: number;
      popupMatchSelectWidth?: boolean;
    }
  >(),
  { open: undefined, allowClear: true, popupMatchSelectWidth: true },
);
const emit = defineEmits<{
  'update:modelValue': [value: Value];
  change: [value: Value, nodes: Node | Node[] | undefined];
  'update:open': [value: boolean];
}>();
const { t } = useLocale();
const picker = ref<InstanceType<typeof InputPicker> | null>(null);
const id = useFieldId('tree-select', () => p.id);
const open = useInputModel(
  () => p.open,
  !!p.defaultOpen,
  (next) => emit('update:open', next),
);
const visible = computed(() => open.value && !p.disabled);
defineExpose({ focus: () => picker.value?.focus() });
function flatten(nodes: Node[], depth = 0, parent?: string): Row[] {
  return nodes.flatMap((n) => [{ node: n, depth, parent }, ...flatten(n.children ?? [], depth + 1, n.value)]);
}
const flat = computed(() => flatten(p.treeData)),
  map = computed(() => new Map(flat.value.map((row) => [row.node.value, row])));
const multi = computed(() => !!(p.multiple || p.treeCheckable)),
  model = useInputModel<Value>(
    () => p.modelValue,
    p.defaultValue ?? (multi.value ? [] : ''),
    (v) => {
      emit('update:modelValue', v);
      emit(
        'change',
        v,
        Array.isArray(v) ? v.flatMap((k) => map.value.get(k)?.node ?? []) : map.value.get(v)?.node,
      );
    },
  );
const selected = computed(() =>
  Array.isArray(model.value) ? model.value : model.value ? [model.value] : [],
);
const nodes = computed(() => selected.value.flatMap((k) => map.value.get(k)?.node ?? [])),
  tags = computed(() => (p.maxTagCount == null ? nodes.value : nodes.value.slice(0, p.maxTagCount)));
function ancestors(k: string) {
  const result: string[] = [];
  let parent = map.value.get(k)?.parent;
  while (parent) {
    result.push(parent);
    parent = map.value.get(parent)?.parent;
  }
  return result;
}
const expanded = ref<string[]>(
  p.treeDefaultExpandAll
    ? flat.value.filter((r) => r.node.children?.length).map((r) => r.node.value)
    : [...new Set([...(p.treeDefaultExpandedKeys ?? []), ...selected.value.flatMap(ancestors)])],
);
const query = ref(''),
  active = ref<string | null>(null),
  search = ref<HTMLInputElement | null>(null),
  tree = ref<HTMLElement | null>(null),
  top = ref(0);
const matches = computed(() => {
  const q = query.value.trim().toLocaleLowerCase();
  if (!q) return null;
  return new Set(
    flat.value
      .filter((r) => r.node.label.toLocaleLowerCase().includes(q))
      .flatMap((r) => [r.node.value, ...ancestors(r.node.value)]),
  );
});
const rows = computed(() =>
  flat.value.filter((r) =>
    matches.value
      ? matches.value.has(r.node.value)
      : ancestors(r.node.value).every((k) => expanded.value.includes(k)),
  ),
);
const height = computed(() => Math.max(32, typeof p.virtual === 'object' ? p.virtual.height : 264)),
  itemHeight = computed(() => Math.max(32, (typeof p.virtual === 'object' && p.virtual.itemHeight) || 36));
const windowRows = computed(() =>
  p.virtual
    ? visibleRowRange(rows.value.length, top.value, height.value, itemHeight.value)
    : { start: 0, end: rows.value.length },
);
const start = computed(() => windowRows.value.start),
  end = computed(() => windowRows.value.end);
function toggle(k: string) {
  expanded.value = expanded.value.includes(k)
    ? expanded.value.filter((v) => v !== k)
    : [...expanded.value, k];
}
const children = (n: Node) => flatten(n.children ?? []).map((r) => r.node);
function choose(n: Node) {
  if (n.disabled || n.selectable === false) {
    if (n.children?.length) toggle(n.value);
    return;
  }
  if (!multi.value) {
    model.value = n.value;
    open.value = false;
    picker.value?.focus();
    return;
  }
  const keys = p.treeCheckable
    ? [n, ...children(n)].filter((n) => !n.disabled).map((n) => n.value)
    : [n.value];
  model.value = keys.every((k) => selected.value.includes(k))
    ? selected.value.filter((k) => !keys.includes(k))
    : [...new Set([...selected.value, ...keys])];
  query.value = '';
  search.value?.focus();
}
async function scrollActive() {
  await nextTick();
  if (!tree.value || !active.value) return;
  const el = Array.from(tree.value.querySelectorAll<HTMLElement>('[data-key]')).find(
    (e) => e.dataset.key === active.value,
  );
  if (el) el.scrollIntoView({ block: 'nearest' });
  else if (p.virtual) {
    const i = rows.value.findIndex((r) => r.node.value === active.value);
    if (i >= 0) tree.value.scrollTop = i * itemHeight.value;
  }
}
watch(
  visible,
  async (show) => {
    if (!show) {
      active.value = null;
      query.value = '';
      top.value = 0;
      return;
    }
    expanded.value = [...new Set([...expanded.value, ...selected.value.flatMap(ancestors)])];
    active.value = selected.value[0] ?? flat.value.find((r) => !r.node.disabled)?.node.value ?? null;
    await nextTick();
    search.value?.focus();
    scrollActive();
  },
  { immediate: true },
);
function key(e: KeyboardEvent) {
  if (p.disabled || e.defaultPrevented || e.isComposing) return;
  if (e.key === 'Backspace' && multi.value && !query.value && selected.value.length) {
    model.value = selected.value.slice(0, -1);
    return;
  }
  if (!open.value) {
    if (['Enter', ' ', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      open.value = true;
    }
    return;
  }
  const row = rows.value.find((r) => r.node.value === active.value);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    const i = rows.value.findIndex((r) => r.node.value === active.value),
      j = nextEnabled(rows.value, i, e.key, (r) => !!r.node.disabled);
    if (j >= 0) active.value = rows.value[j].node.value;
  } else if (e.key === 'ArrowRight' && row?.node.children?.length) {
    if (expanded.value.includes(row.node.value)) active.value = row.node.children[0].value;
    else toggle(row.node.value);
  } else if (e.key === 'ArrowLeft' && row) {
    if (row.node.children?.length && expanded.value.includes(row.node.value)) toggle(row.node.value);
    else if (row.parent) active.value = row.parent;
  } else if ((e.key === 'Enter' || (e.key === ' ' && !p.showSearch)) && row) choose(row.node);
  else if (e.key === 'Escape' || e.key === 'Tab') {
    open.value = false;
    return;
  } else return;
  e.preventDefault();
  scrollActive();
}
const name = computed(() => p.placeholder ?? t('common.select'));
const isExpanded = (n: Node) => !!matches.value || expanded.value.includes(n.value);
</script>

<template>
  <InputPicker
    ref="picker"
    :id="id"
    kind="tree-select"
    :label="label"
    :hint="hint"
    :error="error"
    :size="size"
    :status="status"
    :disabled="disabled"
    :open="open"
    :allow-clear="allowClear"
    :placement="placement"
    :popup-class-name="popupClassName"
    :popup-style="popupStyle"
    @update:open="open = $event"
    @keydown="key"
    :has-value="!!selected.length"
    has-popup="tree"
    :trigger-class="multi ? 'at-select--multiple' : ''"
    :list-id="id + '-tree'"
    :match-width="popupMatchSelectWidth"
    @clear="model = multi ? [] : ''"
  >
    <span
      :class="multi ? 'at-selector__tags' : undefined"
      :style="multi ? undefined : { display: 'contents' }"
    >
      <template v-if="multi"
        ><SelectorTag
          v-for="n in tags"
          :key="n.value"
          :label="n.label"
          :disabled="disabled"
          @remove="choose(n)"
        /><span v-if="nodes.length > tags.length" class="at-selector__tag at-selector__tag--count"
          >+{{ nodes.length - tags.length }}</span
        ></template
      >
      <input
        v-if="showSearch && visible"
        ref="search"
        v-model="query"
        class="at-selector__search"
        :placeholder="multi ? (selected.length ? '' : name) : (nodes[0]?.label ?? name)"
        :aria-label="label ? t('common.searchLabel', { label }) : t('common.searchOptions')"
      />
      <span
        v-else-if="!multi || !selected.length"
        :class="{ 'at-selector__value': !multi, 'at-selector__placeholder': !nodes.length }"
        >{{ nodes[0]?.label ?? name }}</span
      >
    </span>
    <template #popup
      ><ul
        ref="tree"
        :id="id + '-tree'"
        :class="['at-popup__list', 'at-tree-select__tree', virtual && 'at-tree-select__tree--virtual']"
        :style="
          virtual ? { maxHeight: height + 'px', '--at-tree-select-row-height': itemHeight + 'px' } : undefined
        "
        role="tree"
        :aria-multiselectable="multi || undefined"
        :aria-labelledby="label ? id + '-label' : undefined"
        @scroll="top = ($event.currentTarget as HTMLElement).scrollTop"
      >
        <li v-if="!rows.length" class="at-popup__empty"
          ><slot name="empty">{{ notFoundContent ?? t('common.noOptions') }}</slot></li
        >
        <li
          v-if="start"
          role="presentation"
          aria-hidden="true"
          :style="{ height: start * itemHeight + 'px' }"
        />
        <li
          v-for="{ node, depth } in rows.slice(start, end)"
          :key="node.value"
          :data-key="node.value"
          role="treeitem"
          :aria-level="depth + 1"
          :aria-expanded="node.children?.length ? isExpanded(node) : undefined"
          :aria-selected="selected.includes(node.value)"
          :aria-disabled="node.disabled || undefined"
          :class="[
            'at-option',
            'at-tree-select__node',
            {
              'at-option--active': active === node.value,
              'at-option--selected': selected.includes(node.value),
              'at-option--disabled': node.disabled,
              'at-tree-select__node--branch': node.selectable === false,
            },
          ]"
          :style="{ '--at-tree-depth': depth }"
          @mouseenter="!node.disabled && (active = node.value)"
          @click="choose(node)"
        >
          <button
            type="button"
            tabindex="-1"
            :class="[
              'at-tree-select__switcher',
              {
                'at-tree-select__switcher--leaf': !node.children?.length,
                'at-tree-select__switcher--open': isExpanded(node),
              },
            ]"
            :aria-label="t(isExpanded(node) ? 'common.collapse' : 'common.expand')"
            :aria-hidden="!node.children?.length"
            @mousedown.prevent
            @click.stop="node.children?.length && toggle(node.value)"
            ><InputGlyph v-if="node.children?.length" name="right" :size="14"
          /></button>
          <span
            v-if="treeCheckable"
            class="at-tree-select__checkbox"
            :class="{
              'at-tree-select__checkbox--checked': selected.includes(node.value),
              'at-tree-select__checkbox--partial':
                !selected.includes(node.value) && children(node).some((n) => selected.includes(n.value)),
            }"
            aria-hidden="true"
            ><InputGlyph v-if="selected.includes(node.value)" name="check" :size="12"
          /></span>
          <span v-if="node.icon" class="at-tree-select__icon">{{ node.icon }}</span
          ><span class="at-option__label"><InputHighlight :text="node.label" :query="query.trim()" /></span
          ><span v-if="!treeCheckable" class="at-option__check"><InputGlyph name="check" /></span>
        </li>
        <li
          v-if="end < rows.length"
          role="presentation"
          aria-hidden="true"
          :style="{ height: (rows.length - end) * itemHeight + 'px' }"
        /> </ul
    ></template>
  </InputPicker>
</template>
