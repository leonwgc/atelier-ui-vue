<script setup lang="ts">
import './styles/theme.css';
import { ref, computed, watch, nextTick } from 'vue';
import { useLocale } from './locale';
import { useInputModel, useFieldId, nextEnabled, type PopupFieldProps } from './internal/input-state';
import InputPicker from './internal/InputPicker.vue';
import InputGlyph from './internal/InputGlyph.vue';
import InputHighlight from './internal/InputHighlight.vue';
import SelectorTag from './internal/SelectorTag.vue';
import type { CascaderOption as Node } from './internal/select-types';
import './styles/cascader.css';
type Value = string[] | string[][];
const p = withDefaults(
  defineProps<
    PopupFieldProps & {
      options: Node[];
      multiple?: boolean;
      modelValue?: Value;
      defaultValue?: Value;
      expandTrigger?: 'click' | 'hover';
      changeOnSelect?: boolean;
      showSearch?: boolean;
      notFoundContent?: string;
    }
  >(),
  { allowClear: true, open: undefined },
);
const emit = defineEmits<{
  'update:modelValue': [value: Value];
  change: [value: Value, options: Node[] | Node[][]];
  'update:open': [value: boolean];
}>();
const { t } = useLocale();
const picker = ref<InstanceType<typeof InputPicker> | null>(null);
const id = useFieldId('cascader', () => p.id);
const open = useInputModel(
  () => p.open,
  !!p.defaultOpen,
  (next) => emit('update:open', next),
);
const visible = computed(() => open.value && !p.disabled);
defineExpose({ focus: () => picker.value?.focus() });
function resolve(path: string[]) {
  const nodes: Node[] = [];
  let level: Node[] | undefined = p.options;
  for (const key of path) {
    const node: Node | undefined = level?.find((n) => n.value === key);
    if (!node) break;
    nodes.push(node);
    level = node.children;
  }
  return nodes;
}
const model = useInputModel<Value>(
  () => p.modelValue,
  p.defaultValue ?? [],
  (n) => {
    emit('update:modelValue', n);
    emit('change', n, p.multiple ? (n as string[][]).map(resolve) : resolve(n as string[]));
  },
);
const paths = computed<string[][]>(() =>
  p.multiple ? (model.value as string[][]) : model.value.length ? [model.value as string[]] : [],
);
const active = ref<string[]>([]),
  query = ref(''),
  idx = ref(0),
  search = ref<HTMLInputElement | null>(null);
const name = computed(() => p.placeholder ?? t('common.select')),
  empty = computed(() => p.notFoundContent ?? t('common.noOptions'));
const columns = computed(() => [
  p.options,
  ...resolve(active.value).flatMap((n) => (n.children?.length ? [n.children] : [])),
]);
function all(nodes: Node[], trail: Node[] = []): Node[][] {
  return nodes.flatMap((n) => {
    const next = [...trail, n];
    return [
      ...(!n.children?.length || p.changeOnSelect ? [next] : []),
      ...(n.children ? all(n.children, next) : []),
    ];
  });
}
const title = (path: Node[]) => path.map((n) => n.label).join(' / ');
const results = computed(() =>
  query.value
    ? all(p.options)
        .filter(
          (path) =>
            !path.some((n) => n.disabled) &&
            title(path).toLocaleLowerCase().includes(query.value.toLocaleLowerCase()),
        )
        .slice(0, 50)
    : [],
);
watch(query, () => (idx.value = 0));
watch(
  visible,
  async (show) => {
    if (!show) {
      query.value = '';
      return;
    }
    active.value = [...(paths.value[0] ?? [])];
    await nextTick();
    search.value?.focus();
  },
  { immediate: true },
);
const same = (a: string[], b: string[]) => a.length === b.length && a.every((v, i) => v === b[i]);
function update(path: string[]) {
  model.value = p.multiple
    ? paths.value.some((v) => same(v, path))
      ? paths.value.filter((v) => !same(v, path))
      : [...paths.value, path]
    : path;
}
function commit(path: Node[]) {
  update(path.map((n) => n.value));
  if (!p.multiple) open.value = false;
  query.value = '';
  if (p.multiple && p.showSearch) search.value?.focus();
  else picker.value?.focus();
}
const leaf = (n: Node) => n.isLeaf ?? !n.children?.length;
function activate(depth: number, n: Node, hover = false) {
  if (n.disabled) return;
  active.value = [...active.value.slice(0, depth), n.value];
  if (hover) return;
  if (leaf(n)) commit(resolve(active.value));
  else if (p.changeOnSelect) update(active.value);
}
function selected(depth: number, n: Node) {
  const path = [...active.value.slice(0, depth), n.value];
  return p.multiple
    ? paths.value.some((v) => same(v, path))
    : path.every((k, i) => paths.value[0]?.[i] === k);
}
function key(e: KeyboardEvent) {
  if (p.disabled || e.defaultPrevented || e.isComposing) return;
  if (!open.value) {
    if (['Enter', ' ', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      open.value = true;
    }
    return;
  }
  if (e.key === 'Escape' || e.key === 'Tab') {
    open.value = false;
    return;
  }
  if (query.value) {
    if (e.key === 'ArrowDown') idx.value = Math.min(idx.value + 1, results.value.length - 1);
    else if (e.key === 'ArrowUp') idx.value = Math.max(idx.value - 1, 0);
    else if (e.key === 'Enter' && results.value[idx.value]) commit(results.value[idx.value]);
    else return;
    e.preventDefault();
    return;
  }
  const d = Math.max(0, active.value.length - 1),
    col = columns.value[d] ?? p.options,
    at = col.findIndex((n) => n.value === active.value[d]),
    node = col[at];
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    const i = nextEnabled(col, at, e.key, (n) => !!n.disabled);
    if (i >= 0) active.value = [...active.value.slice(0, d), col[i].value];
  } else if (e.key === 'ArrowRight') {
    const child = node?.children?.find((n) => !n.disabled);
    if (child) active.value = [...active.value.slice(0, d + 1), child.value];
  } else if (e.key === 'ArrowLeft') {
    if (d) active.value = active.value.slice(0, d);
  } else if (e.key === 'Enter' && node) activate(d, node);
  else return;
  e.preventDefault();
}
function display(path: string[]) {
  const nodes = resolve(path);
  return nodes.length === path.length ? title(nodes) : path.join(' / ');
}
</script>

<template>
  <InputPicker
    ref="picker"
    :id="id"
    kind="cascader"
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
    :has-value="!!paths.length"
    has-popup="tree"
    :list-id="id + '-popup'"
    :trigger-class="showSearch ? 'at-cascader--searchable' : ''"
    @clear="
      model = [];
      active = [];
    "
  >
    <span v-if="multiple && paths.length" class="at-selector__tags"
      ><SelectorTag
        v-for="path in paths"
        :key="JSON.stringify(path)"
        :label="display(path)"
        :disabled="disabled"
        @remove="update(path)"
        ><slot name="display" :labels="resolve(path).map((n) => n.label)" :selected-options="resolve(path)">{{
          display(path)
        }}</slot></SelectorTag
      ></span
    >
    <input
      v-if="visible && showSearch"
      ref="search"
      v-model="query"
      class="at-selector__search"
      :placeholder="paths.length ? (multiple ? '' : display(paths[0])) : name"
      :aria-label="label ? t('common.searchLabel', { label }) : t('common.searchOptions')"
    />
    <span
      v-else-if="!multiple || !paths.length"
      :class="['at-selector__value', !paths.length && 'at-selector__placeholder']"
      ><slot
        v-if="paths.length"
        name="display"
        :labels="resolve(paths[0]).map((n) => n.label)"
        :selected-options="resolve(paths[0])"
        >{{ display(paths[0]) }}</slot
      ><template v-else>{{ name }}</template></span
    >
    <template #popup>
      <ul
        v-if="query"
        :id="id + '-popup'"
        class="at-popup__list at-cascader__search-list"
        role="listbox"
        :aria-multiselectable="multiple || undefined"
        :aria-label="t('common.searchResults')"
        ><li v-if="!results.length" class="at-popup__empty"
          ><slot name="empty">{{ empty }}</slot></li
        ><li
          v-for="(path, i) in results"
          :key="JSON.stringify(path.map((n) => n.value))"
          class="at-option"
          :class="{ 'at-option--active': idx === i }"
          role="option"
          :aria-selected="
            multiple
              ? paths.some((v) =>
                  same(
                    v,
                    path.map((n) => n.value),
                  ),
                )
              : idx === i
          "
          @mouseenter="idx = i"
          @click="commit(path)"
          ><span class="at-option__label"><InputHighlight :text="title(path)" :query="query" /></span></li
      ></ul>
      <div v-else :id="id + '-popup'" class="at-cascader__columns"
        ><ul
          v-for="(col, depth) in columns"
          :key="depth"
          class="at-cascader__column"
          role="listbox"
          :aria-multiselectable="multiple || undefined"
          :aria-label="t('cascader.level', { level: depth + 1 })"
          ><li v-if="!col.length" class="at-popup__empty"
            ><slot name="empty">{{ empty }}</slot></li
          >
          <li
            v-for="node in col"
            :key="node.value"
            role="option"
            :aria-selected="selected(depth, node)"
            :aria-disabled="node.disabled || undefined"
            :class="[
              'at-option',
              'at-cascader__option',
              {
                'at-option--active': active[depth] === node.value,
                'at-option--selected': selected(depth, node),
                'at-option--disabled': node.disabled,
              },
            ]"
            @click="activate(depth, node)"
            @mouseenter="expandTrigger === 'hover' && !leaf(node) && activate(depth, node, true)"
            ><span class="at-option__label">{{ node.label }}</span
            ><span :class="leaf(node) ? 'at-option__check' : 'at-cascader__arrow'"
              ><InputGlyph :name="leaf(node) ? 'check' : 'right'" :size="leaf(node) ? 16 : 14" /></span
          ></li> </ul
      ></div>
    </template>
  </InputPicker>
</template>
