<script setup lang="ts">
import DataChevron from './DataChevron.vue';
import { computed } from 'vue';
import type { TreeNode, TreeProps } from '../Tree.vue';
import { useLocale } from '../locale';
import { isLeaf, type TreeRow, type TreeActions } from './tree-data';
const props = defineProps<{
  row: TreeRow;
  config: TreeProps;
  actions: TreeActions;
  expanded: string[];
  selected: string[];
  checked: Set<string>;
  half: Set<string>;
  loading: string[];
}>();
const locale = useLocale();
const node = computed(() => props.row.node),
  leaf = computed(() => isLeaf(node.value)),
  open = computed(() => props.expanded.includes(node.value.key));
const canSelect = computed(
  () => props.config.selectable !== false && node.value.selectable !== false && !node.value.disabled,
);
const canCheck = computed(() => props.config.checkable && node.value.checkable !== false);
const title = computed(() => String(node.value.title ?? '')),
  filter = computed(() => props.config.filterValue ?? '');
const match = computed(() =>
  filter.value ? title.value.toLocaleLowerCase().indexOf(filter.value.toLocaleLowerCase()) : -1,
);
const icon = computed(
  () =>
    node.value.icon ??
    (typeof props.config.icon === 'function'
      ? props.config.icon(node.value, { expanded: open.value, leaf: leaf.value })
      : props.config.icon),
);
function click(e: MouseEvent) {
  if (node.value.disabled) return;
  if (canSelect.value) props.actions.select(node.value, e);
  if (props.config.expandAction === 'click' && !leaf.value) props.actions.expand(node.value);
}
function leave(e: DragEvent) {
  const el = e.currentTarget as HTMLElement;
  if (!(e.relatedTarget instanceof Node) || !el.contains(e.relatedTarget)) delete el.dataset.drop;
}
defineSlots<{
  title?: (args: { node: TreeNode }) => unknown;
  icon?: (args: { node: TreeNode; expanded: boolean; leaf: boolean }) => unknown;
  switcherIcon?: (args: { node: TreeNode; expanded: boolean }) => unknown;
}>();
</script>
<template>
  <li
    role="treeitem"
    :aria-level="row.level + 1"
    :aria-posinset="row.pos"
    :aria-setsize="row.size"
    :aria-expanded="leaf ? undefined : open"
    :aria-selected="canSelect ? selected.includes(node.key) : undefined"
    :aria-checked="canCheck ? (half.has(node.key) ? 'mixed' : checked.has(node.key)) : undefined"
    :aria-disabled="node.disabled || undefined"
    :data-key="node.key"
    tabindex="-1"
    class="at-tree__node"
    :class="{
      'at-tree__node--selected': selected.includes(node.key),
      'at-tree__node--disabled': node.disabled,
      'at-tree__node--matched': match >= 0,
      'at-tree__node--leaf': leaf,
    }"
    :style="{ '--at-tree-level': row.level }"
  >
    <div
      class="at-tree__row"
      :draggable="!!config.onReorder && !node.disabled"
      @click="click"
      @dragstart="actions.start($event, node)"
      @dragend="actions.end"
      @dragover="actions.drag($event, node, false)"
      @dragleave="leave"
      @drop="actions.drag($event, node, true)"
    >
      <template v-if="config.showLine"
        ><span
          v-for="(last, i) in row.ancestorsLast"
          :key="i"
          class="at-tree__indent"
          :class="{ 'at-tree__indent--end': last }"
          aria-hidden="true" />
        <span
          v-if="row.level"
          class="at-tree__connector"
          :class="{ 'at-tree__connector--last': row.isLast }"
          aria-hidden="true"
      /></template>
      <button
        type="button"
        tabindex="-1"
        :aria-hidden="leaf"
        :aria-label="locale.t(open ? 'common.collapse' : 'common.expand')"
        class="at-tree__switcher"
        :class="{
          'at-tree__switcher--leaf': leaf,
          'at-tree__switcher--open': open,
          'at-tree__switcher--loading': loading.includes(node.key),
        }"
        @click.stop="!leaf && actions.expand(node)"
      >
        <span v-if="loading.includes(node.key)" class="at-tree__spinner" />
        <slot v-else-if="!leaf" name="switcherIcon" :node="node" :expanded="open"
          ><template v-if="config.switcherIcon">{{ config.switcherIcon }}</template
          ><DataChevron v-else direction="right" :size="14"
        /></slot>
      </button>
      <span
        v-if="canCheck"
        role="presentation"
        class="at-tree__checkbox"
        :class="{
          'at-tree__checkbox--checked': checked.has(node.key),
          'at-tree__checkbox--half': half.has(node.key),
          'at-tree__checkbox--disabled': node.disabled || node.disableCheckbox,
        }"
        @click.stop="actions.check(node)"
      >
        <svg
          v-if="checked.has(node.key)"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="m5 12 4.5 4.5L19 7" />
        </svg>
      </span>
      <span v-if="config.showIcon && (icon || $slots.icon)" class="at-tree__icon"
        ><slot name="icon" :node="node" :expanded="open" :leaf="leaf">{{ icon }}</slot></span
      >
      <span class="at-tree__title" :class="{ 'at-tree__title--selectable': canSelect }"
        ><slot name="title" :node="node">
          <template v-if="match >= 0"
            >{{ title.slice(0, match)
            }}<mark>{{ title.slice(match, match + filter.length) }}</mark
            >{{ title.slice(match + filter.length) }}</template
          ><template v-else>{{ title }}</template>
        </slot></span
      >
    </div>
    <div v-if="!config.virtual && !leaf && node.children" class="at-tree__children" :aria-hidden="!open">
      <ul role="group" class="at-tree__group">
        <TreeNodeRow
          v-for="(child, i) in node.children"
          :key="child.key"
          :config="config"
          :actions="actions"
          :expanded="expanded"
          :selected="selected"
          :checked="checked"
          :half="half"
          :loading="loading"
          :row="{
            node: child,
            level: row.level + 1,
            isLast: i === node.children.length - 1,
            ancestorsLast: row.level ? [...row.ancestorsLast, row.isLast] : [],
          }"
        >
          <template v-if="$slots.title" #title="args"><slot name="title" v-bind="args" /></template>
          <template v-if="$slots.icon" #icon="args"><slot name="icon" v-bind="args" /></template>
          <template v-if="$slots.switcherIcon" #switcherIcon="args"
            ><slot name="switcherIcon" v-bind="args"
          /></template>
        </TreeNodeRow>
      </ul>
    </div>
  </li>
</template>
