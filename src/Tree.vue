<script lang="ts">
export interface TreeNode {
  key: string;
  title: string;
  children?: TreeNode[];
  disabled?: boolean;
  disableCheckbox?: boolean;
  selectable?: boolean;
  checkable?: boolean;
  icon?: string;
  isLeaf?: boolean;
}

export interface TreeMove {
  key: string;
  target: string;
  position: 'before' | 'inside' | 'after';
}
export interface TreeCheckInfo {
  checked: boolean;
  node: TreeNode;
  halfCheckedKeys: string[];
}

export interface TreeProps {
  treeData: TreeNode[];
  /** Enable drag-and-drop and Alt+arrow reordering. Apply the new tree to commit the move. */
  onReorder?: (data: TreeNode[], move: TreeMove) => void;
  /** Render only visible fixed-height rows, including nodes revealed by search or expansion. */
  virtual?: boolean | { height: number; itemHeight?: number };
  checkable?: boolean;
  /** Check nodes independently instead of cascading to parents and children. */
  checkStrictly?: boolean;
  selectable?: boolean;
  multiple?: boolean;
  expandedKeys?: string[];
  defaultExpandedKeys?: string[];
  defaultExpandAll?: boolean;
  selectedKeys?: string[];
  defaultSelectedKeys?: string[];
  checkedKeys?: string[];
  defaultCheckedKeys?: string[];
  showLine?: boolean;
  showIcon?: boolean;
  icon?: string | ((node: TreeNode, state: { expanded: boolean; leaf: boolean }) => string);
  switcherIcon?: string;
  /** Highlight matching titles and auto-expand their ancestors. */
  filterValue?: string;
  /** Lazily load children when a non-leaf node without children expands. */
  loadData?: (node: TreeNode) => Promise<void>;
  /** Clicking the title toggles expansion as well as selection. */
  expandAction?: 'click' | false;
  blockNode?: boolean;
  label?: string;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/tree.css';
import { computed, ref, nextTick, onMounted, onUpdated } from 'vue';
import { useLocale } from './locale';
import TreeNodeRow from './internal/TreeNodeRow.vue';
import { useDataState } from './internal/data-state';
import { visibleRowRange } from './internal/virtual';
import {
  isLeaf,
  conduct,
  walk,
  descendants,
  moveNode,
  type TreeRow,
  type TreeActions,
} from './internal/tree-data';
const props = withDefaults(defineProps<TreeProps>(), {
  selectable: true,
  filterValue: '',
  expandAction: false,
});
const emit = defineEmits<{
  'update:expandedKeys': [string[]];
  'update:selectedKeys': [string[]];
  'update:checkedKeys': [string[]];
  expand: [string[], { expanded: boolean; node: TreeNode }];
  select: [string[], { selected: boolean; node: TreeNode }];
  check: [string[], TreeCheckInfo];
}>();
const locale = useLocale(),
  root = ref<HTMLUListElement>(),
  scrollTop = ref(0);
const model = computed(() => {
  const parents = new Map<string, string | null>(),
    nodes = new Map<string, TreeNode>(),
    branches: string[] = [];
  walk(props.treeData, (node, parent) => {
    parents.set(node.key, parent?.key ?? null);
    nodes.set(node.key, node);
    if (!isLeaf(node)) branches.push(node.key);
  });
  return { parents, nodes, branches };
});
const expanded = useDataState(
  () => props.expandedKeys,
  props.defaultExpandedKeys ?? (props.defaultExpandAll ? model.value.branches : []),
  (keys) => emit('update:expandedKeys', keys),
);
const selected = useDataState(
  () => props.selectedKeys,
  props.defaultSelectedKeys ?? [],
  (keys) => emit('update:selectedKeys', keys),
);
const raw = useDataState(
  () => props.checkedKeys,
  props.defaultCheckedKeys ?? [],
  (keys) => emit('update:checkedKeys', keys),
);
const loading = ref<string[]>([]);
const open = computed(() => {
  const keys = new Set(expanded.value);
  if (props.filterValue)
    model.value.nodes.forEach((node) => {
      if (!node.title?.toLocaleLowerCase().includes(props.filterValue.toLocaleLowerCase())) return;
      let p = model.value.parents.get(node.key);
      while (p) {
        keys.add(p);
        p = model.value.parents.get(p);
      }
    });
  return [...keys];
});
const state = computed(() =>
  props.checkStrictly
    ? { checked: new Set(raw.value), half: new Set<string>() }
    : conduct(props.treeData, new Set(raw.value)),
);
const height = computed(() => Math.max(32, typeof props.virtual === 'object' ? props.virtual.height : 320));
const itemHeight = computed(() =>
  Math.max(32, (typeof props.virtual === 'object' && props.virtual.itemHeight) || 32),
);
const flatRows = computed(() => {
  const rows: TreeRow[] = [];
  function append(nodes: TreeNode[], level: number, ancestorsLast: boolean[]) {
    nodes.forEach((node, i) => {
      const isLast = i === nodes.length - 1;
      rows.push({ node, level, isLast, ancestorsLast, pos: i + 1, size: nodes.length });
      if (node.children && open.value.includes(node.key))
        append(node.children, level + 1, level ? [...ancestorsLast, isLast] : []);
    });
  }
  append(props.treeData, 0, []);
  return rows;
});
const range = computed(() =>
  visibleRowRange(flatRows.value.length, scrollTop.value, height.value, itemHeight.value),
);
const rows = computed(() =>
  props.virtual
    ? flatRows.value.slice(range.value.start, range.value.end)
    : props.treeData.map((node, i) => ({
        node,
        level: 0,
        isLast: i === props.treeData.length - 1,
        ancestorsLast: [],
      })),
);
function toggleExpand(node: TreeNode) {
  if (node.disabled) return;
  const opening = !open.value.includes(node.key),
    keys = opening ? [...open.value, node.key] : open.value.filter((k) => k !== node.key);
  expanded.value = keys;
  emit('expand', keys, { expanded: opening, node });
  if (opening && props.loadData && !node.children?.length && !loading.value.includes(node.key)) {
    loading.value = [...loading.value, node.key];
    void Promise.resolve()
      .then(() => props.loadData?.(node))
      .finally(() => {
        loading.value = loading.value.filter((k) => k !== node.key);
      });
  }
}
function select(node: TreeNode, e: MouseEvent | KeyboardEvent) {
  if (node.disabled || !props.selectable || node.selectable === false) return;
  const active = selected.value.includes(node.key),
    add = props.multiple && (e.ctrlKey || e.metaKey || e.shiftKey);
  const keys = active
    ? add
      ? selected.value.filter((k) => k !== node.key)
      : selected.value.length > 1
        ? [node.key]
        : []
    : add
      ? [...selected.value, node.key]
      : [node.key];
  selected.value = keys;
  emit('select', keys, { selected: !active, node });
}
function check(node: TreeNode) {
  if (node.disabled || node.disableCheckbox) return;
  const active = state.value.checked.has(node.key);
  let keys: string[];
  if (props.checkStrictly) {
    keys = active ? raw.value.filter((k) => k !== node.key) : [...raw.value, node.key];
  } else {
    const affected = new Set([node.key, ...descendants(node).map((n) => n.key)]);
    const base = new Set([...state.value.checked].filter((k) => !affected.has(k)));
    if (!active) affected.forEach((k) => base.add(k));
    keys = [...conduct(props.treeData, base).checked];
  }
  raw.value = keys;
  emit('check', keys, {
    checked: !active,
    node,
    halfCheckedKeys: props.checkStrictly ? [] : [...conduct(props.treeData, new Set(keys)).half],
  });
}
const findNode = (key: string) => model.value.nodes.get(key);
function valid(source: TreeNode, target: TreeNode, position: TreeMove['position']) {
  if (source.disabled || target.disabled || (position === 'inside' && target.isLeaf)) return false;
  let key: string | null | undefined = target.key;
  while (key != null) {
    if (key === source.key) return false;
    key = model.value.parents.get(key);
  }
  return true;
}
function reorder(source: TreeNode, target: TreeNode, position: TreeMove['position']) {
  if (valid(source, target, position))
    props.onReorder?.(moveNode(props.treeData, source, target, position), {
      key: source.key,
      target: target.key,
      position,
    });
}
let dragging: string | undefined;
const actions: TreeActions = {
  expand: toggleExpand,
  select,
  check,
  start: (event, node) => {
    if (!event.dataTransfer || !props.onReorder) return;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', node.key);
    dragging = node.key;
  },
  end: () => {
    dragging = undefined;
  },
  drag: (event, node, commit) => {
    const source = dragging === undefined ? undefined : findNode(dragging),
      el = event.currentTarget as HTMLElement,
      rect = el.getBoundingClientRect();
    const ratio = (event.clientY - rect.top) / rect.height;
    const pos = ratio < 0.25 ? 'before' : ratio > 0.75 ? 'after' : 'inside';
    if (!source || !valid(source, node, pos)) {
      delete el.dataset.drop;
      return;
    }
    event.preventDefault();
    if (commit) {
      delete el.dataset.drop;
      dragging = undefined;
      reorder(source, node, pos);
    } else {
      el.dataset.drop = pos;
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
    }
  },
};
const visibleItems = () =>
  Array.from(root.value?.querySelectorAll<HTMLElement>('[role="treeitem"]') ?? []).filter(
    (el) => !el.closest('.at-tree__children[aria-hidden="true"]'),
  );
const renderedItem = (key: string) => visibleItems().find((el) => el.dataset.key === key);
function keyboard(event: KeyboardEvent) {
  if (event.defaultPrevented) return;
  const current = (event.target as HTMLElement).closest<HTMLElement>('[role="treeitem"]');
  if (!current) return;
  const key = current.dataset.key!,
    node = findNode(key),
    items = visibleItems(),
    index = flatRows.value.findIndex((r) => r.node.key === key);
  if (!node) return;
  if (
    props.onReorder &&
    event.altKey &&
    ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)
  ) {
    event.preventDefault();
    const parentKey = model.value.parents.get(key);
    const parent = parentKey == null ? undefined : findNode(parentKey);
    const siblings = parent?.children ?? props.treeData;
    const at = siblings.indexOf(node);
    const target = event.key === 'ArrowLeft' ? parent : siblings[at + (event.key === 'ArrowDown' ? 1 : -1)];
    const position = event.key === 'ArrowRight' ? 'inside' : event.key === 'ArrowUp' ? 'before' : 'after';
    if (target) reorder(node, target, position);
    return;
  }
  const count = flatRows.value.length;
  const focusAt = (position: number) => {
    const at = Math.max(0, Math.min(position, count - 1));

    const target = flatRows.value[at]?.node.key;
    if (target == null || !root.value) return;
    const item = renderedItem(target);
    if (item) {
      item.focus();
      return;
    }

    root.value.scrollTop = at * itemHeight.value;
    scrollTop.value = root.value.scrollTop;
    nextTick(() => renderedItem(target)?.focus());
  };
  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault();
      focusAt(index + 1);
      break;
    case 'ArrowUp':
      event.preventDefault();
      focusAt(index - 1);
      break;
    case 'Home':
      event.preventDefault();
      focusAt(0);
      break;
    case 'End':
      event.preventDefault();
      focusAt(count - 1);
      break;
    case 'ArrowRight':
      event.preventDefault();
      if (isLeaf(node)) break;
      if (!open.value.includes(key)) toggleExpand(node);
      else focusAt(index + 1);
      break;
    case 'ArrowLeft': {
      event.preventDefault();
      if (!isLeaf(node) && open.value.includes(key)) {
        toggleExpand(node);
        break;
      }
      const parentKey = model.value.parents.get(key);
      if (parentKey != null) {
        if (props.virtual) focusAt(flatRows.value.findIndex((row) => row.node.key === parentKey));
        else renderedItem(parentKey)?.focus();
      }
      break;
    }
    case 'Enter':
      event.preventDefault();
      if (!node.disabled && props.selectable && node.selectable !== false) select(node, event);
      else if (!isLeaf(node)) toggleExpand(node);
      break;
    case ' ':
      event.preventDefault();
      if (props.checkable && node.checkable !== false && !node.disabled && !node.disableCheckbox) check(node);
      else if (!node.disabled && props.selectable) select(node, event);
      break;
    default: {
      if (event.key.length === 1 && /\S/.test(event.key)) {
        const lower = event.key.toLocaleLowerCase();
        if (props.virtual) {
          for (let distance = 1; distance <= count; distance++) {
            const at = (index + distance) % count;
            const title = flatRows.value[at].node.title;
            if (typeof title === 'string' && title.toLocaleLowerCase().startsWith(lower)) {
              focusAt(at);
              break;
            }
          }
          break;
        }
        const ordered = [...items.slice(index + 1), ...items.slice(0, index + 1)];
        ordered
          .find((item) =>
            item.querySelector('.at-tree__title')?.textContent?.trim().toLocaleLowerCase().startsWith(lower),
          )
          ?.focus();
      }
    }
  }
}

function rove() {
  const items = visibleItems(),
    target = items.find((el) => el.getAttribute('aria-selected') === 'true') ?? items[0];
  items.forEach((el) => {
    el.tabIndex = el === target ? 0 : -1;
  });
}
onMounted(rove);
onUpdated(rove);
</script>

<template>
  <ul
    ref="root"
    role="tree"
    class="at-tree"
    :aria-label="label ?? locale.t('tree.label')"
    :aria-multiselectable="multiple || undefined"
    :class="{
      'at-tree--virtual': virtual,
      'at-tree--line': showLine,
      'at-tree--block': blockNode,
      'at-tree--checkable': checkable,
    }"
    :style="virtual ? { maxHeight: height + 'px', '--at-tree-row-height': itemHeight + 'px' } : undefined"
    @keydown="keyboard"
    @scroll="scrollTop = root?.scrollTop ?? 0"
  >
    <li
      v-if="virtual && range.start"
      aria-hidden="true"
      role="presentation"
      :style="{ height: range.start * itemHeight + 'px' }"
    />
    <TreeNodeRow
      v-for="row in rows"
      :key="row.node.key"
      :row="row"
      :config="props"
      :actions="actions"
      :expanded="open"
      :selected="selected"
      :checked="state.checked"
      :half="state.half"
      :loading="loading"
    >
      <template v-if="$slots.title" #title="args"><slot name="title" v-bind="args" /></template>
      <template v-if="$slots.icon" #icon="args"><slot name="icon" v-bind="args" /></template>
      <template v-if="$slots.switcherIcon" #switcherIcon="args"
        ><slot name="switcherIcon" v-bind="args"
      /></template>
    </TreeNodeRow>
    <li
      v-if="virtual && range.end < flatRows.length"
      aria-hidden="true"
      role="presentation"
      :style="{ height: (flatRows.length - range.end) * itemHeight + 'px' }"
    />
  </ul>
</template>
