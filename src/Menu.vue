<script lang="ts">
export interface MenuItem {
  key: string;
  label?: string;
  icon?: string;
  disabled?: boolean;
  danger?: boolean;
  type?: 'item' | 'group' | 'divider';
  /** Submenu entries (type `item`) or group members (type `group`). */
  children?: MenuItem[];
  href?: string;
  onClick?: (item: MenuItem) => void;
}
export type MenuMode = 'inline' | 'vertical' | 'horizontal';

export interface MenuProps {
  items: MenuItem[];
  mode?: MenuMode;
  selectedKey?: string;
  defaultSelectedKey?: string;
  openKeys?: string[];
  defaultOpenKeys?: string[];
  /** Inline rail with icons only; submenus open as flyouts. */
  collapsed?: boolean;
  theme?: 'light' | 'dark';
  inlineIndent?: number;
  selectable?: boolean;
  label?: string;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/menu.css';
import { ref, onMounted, onUpdated } from 'vue';
import { useLocale } from './locale';
import { useDataState } from './internal/data-state';
import MenuBranch from './internal/MenuBranch.vue';
import { focusSibling, visibleMenuItems } from './internal/menu';
const props = withDefaults(defineProps<MenuProps>(), {
  mode: 'inline',
  theme: 'light',
  inlineIndent: 20,
  selectable: true,
});
const emit = defineEmits<{
  'update:selectedKey': [string];
  select: [string, MenuItem];
  'update:openKeys': [string[]];
  openChange: [string[]];
}>();
const locale = useLocale(),
  root = ref<HTMLElement>(),
  selected = useDataState(
    () => props.selectedKey,
    props.defaultSelectedKey ?? '',
    (key) => emit('update:selectedKey', key),
  );
const opened = useDataState(
  () => props.openKeys,
  props.defaultOpenKeys ?? [],
  (keys) => {
    emit('update:openKeys', keys);
    emit('openChange', keys);
  },
);
function select(item: MenuItem) {
  if (item.disabled) return;
  item.onClick?.(item);
  if (props.selectable) {
    selected.value = item.key;
    emit('select', item.key, item);
  }
}
function toggle(key: string) {
  opened.value = opened.value.includes(key) ? opened.value.filter((k) => k !== key) : [...opened.value, key];
}
function rove() {
  if (!root.value) return;
  const items = visibleMenuItems(root.value);
  const active = items.find((el) => el.getAttribute('aria-current') === 'page') ?? items[0];
  items.forEach((el) => {
    el.tabIndex = el === active ? 0 : -1;
  });
}
onMounted(rove);
onUpdated(rove);
function keyboard(e: KeyboardEvent) {
  const el = e.target as HTMLElement;
  if (e.defaultPrevented || el.getAttribute('role') !== 'menuitem' || !root.value) return;
  const horizontal = props.mode === 'horizontal';
  const step =
    e.key === (horizontal ? 'ArrowRight' : 'ArrowDown')
      ? 1
      : e.key === (horizontal ? 'ArrowLeft' : 'ArrowUp')
        ? -1
        : e.key === 'Home'
          ? 'first'
          : e.key === 'End'
            ? 'last'
            : undefined;
  if (step != null) {
    e.preventDefault();
    focusSibling(root.value, el, step);
  }
}
</script>

<template>
  <ul
    ref="root"
    class="at-menu"
    :class="[
      'at-menu--' + mode,
      'at-menu--' + theme,
      { 'at-menu--collapsed': collapsed && mode === 'inline' },
    ]"
    role="menubar"
    :aria-label="label ?? locale.t('menu.label')"
    :aria-orientation="mode === 'horizontal' ? 'horizontal' : 'vertical'"
    :style="{ '--at-menu-indent': inlineIndent + 'px' }"
    @keydown="keyboard"
  >
    <MenuBranch
      v-for="item in items"
      :key="item.key"
      :item="item"
      :depth="0"
      :config="props"
      :selected="selected"
      :opened="opened"
      :select="select"
      :toggle="toggle"
    >
      <template v-if="$slots.label" #label="args"><slot name="label" v-bind="args" /></template>
      <template v-if="$slots.icon" #icon="args"><slot name="icon" v-bind="args" /></template>
    </MenuBranch>
  </ul>
</template>
