<script setup lang="ts">
import { ref, computed, watch, nextTick, onBeforeUnmount } from 'vue';
import type { MenuItem, MenuProps } from '../Menu.vue';
import { useConfig, themeStyle } from '../config';
import { getFloatingPosition, type FloatingPosition } from './popupPosition';
import { observePosition } from './overlayLifecycle';
import DataChevron from './DataChevron.vue';
import { containsKey, focusSibling } from './menu';
import '../styles/floating.css';
const props = defineProps<{
  item: MenuItem;
  config: MenuProps;
  selected: string;
  opened: string[];
  depth: number;
  inFlyout?: boolean;
  select: (item: MenuItem) => void;
  toggle: (key: string) => void;
  onActivate?: () => void;
}>();
const configStyle = useConfig(),
  anchor = ref<HTMLButtonElement>(),
  panel = ref<HTMLElement>(),
  list = ref<HTMLUListElement>(),
  flyOpen = ref(false),
  position = ref<FloatingPosition>();
const hasChildren = computed(() => !!props.item.children?.length);
const fly = computed(() => props.inFlyout || props.config.mode !== 'inline' || props.config.collapsed);
const horizontal = computed(() => props.config.mode === 'horizontal' && !props.inFlyout);
const open = computed(() => (fly.value ? flyOpen.value : props.opened.includes(props.item.key)));
const indent = computed(() => ({
  paddingLeft: 'calc(12px + ' + props.depth + ' * var(--at-menu-indent, 20px))',
}));
const compact = computed(() => props.config.collapsed && !props.depth && !props.inFlyout);
let timer: ReturnType<typeof setTimeout> | undefined;
function schedule(v: boolean, delay = v ? 60 : 160) {
  clearTimeout(timer);
  if (!props.item.disabled && fly.value && hasChildren.value)
    timer = setTimeout(() => {
      flyOpen.value = v;
    }, delay);
}
function close() {
  flyOpen.value = false;
  props.onActivate?.();
}
function click(e: MouseEvent) {
  if (props.item.disabled) {
    e.preventDefault();
    return;
  }
  if (hasChildren.value) {
    clearTimeout(timer);
    if (fly.value) flyOpen.value = !flyOpen.value;
    else props.toggle(props.item.key);
  } else {
    props.select(props.item);
    props.onActivate?.();
  }
}
function triggerKey(e: KeyboardEvent) {
  if (!hasChildren.value) return;
  if (!fly.value) {
    if ((e.key === 'ArrowRight' && !open.value) || (e.key === 'ArrowLeft' && open.value)) {
      e.preventDefault();
      props.toggle(props.item.key);
    }
    return;
  }
  if ([horizontal.value ? 'ArrowDown' : 'ArrowRight', 'Enter', ' '].includes(e.key)) {
    e.preventDefault();
    e.stopPropagation();
    clearTimeout(timer);
    flyOpen.value = true;
    nextTick(() =>
      list.value?.querySelector<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])')?.focus(),
    );
  }
}
function panelKey(e: KeyboardEvent) {
  const current = e.target as HTMLElement;
  if (!list.value) return;
  if (
    e.key === 'ArrowDown' ||
    (e.key === 'ArrowUp' && !(horizontal.value && current === list.value.querySelector('[role="menuitem"]')))
  ) {
    e.preventDefault();
    e.stopPropagation();
    focusSibling(list.value, current, e.key === 'ArrowDown' ? 1 : -1);
  } else if (e.key === (horizontal.value ? 'ArrowUp' : 'ArrowLeft') || e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    flyOpen.value = false;
    anchor.value?.focus();
  } else if (e.key === 'Tab') flyOpen.value = false;
}
watch(
  [panel, anchor],
  ([p, a], _, cleanup) => {
    if (!p || !a) return;
    function update() {
      position.value = getFloatingPosition(
        a!,
        p!,
        horizontal.value ? 'bottom-start' : 'right-start',
        horizontal.value ? 8 : 4,
      );
    }
    const stop = observePosition([p, a], update);
    function outside(e: PointerEvent) {
      if (e.target instanceof Node && !p!.contains(e.target) && !a!.contains(e.target)) flyOpen.value = false;
    }
    function dismiss(event: KeyboardEvent) {
      if (event.key === 'Escape') flyOpen.value = false;
    }
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', outside);
    cleanup(() => {
      stop();
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', outside);
    });
  },
  { flush: 'post' },
);
onBeforeUnmount(() => clearTimeout(timer));
defineSlots<{
  label?: (args: { item: MenuItem }) => unknown;
  icon?: (args: { item: MenuItem }) => unknown;
}>();
</script>
<template>
  <li v-if="item.type === 'divider'" role="separator" class="at-menu__divider" />
  <li v-else-if="item.type === 'group'" role="none" class="at-menu__group">
    <span class="at-menu__group-label" :style="!inFlyout ? indent : undefined"
      ><slot name="label" :item="item">{{ item.label }}</slot></span
    >
    <ul role="group">
      <MenuBranch
        v-for="child in item.children"
        :key="child.key"
        :item="child"
        :depth="depth"
        :config="config"
        :selected="selected"
        :opened="opened"
        :in-flyout="inFlyout"
        :select="select"
        :toggle="toggle"
        :on-activate="onActivate"
      >
        <template v-if="$slots.label" #label="args"><slot name="label" v-bind="args" /></template>
        <template v-if="$slots.icon" #icon="args"><slot name="icon" v-bind="args" /></template>
      </MenuBranch>
    </ul>
  </li>
  <li
    v-else
    role="none"
    class="at-menu__li"
    :class="{ 'at-menu__submenu': hasChildren, 'at-menu__submenu--open': hasChildren && open }"
    @mouseenter="schedule(true)"
    @mouseleave="schedule(false)"
  >
    <component
      :is="!hasChildren && item.href ? 'a' : 'button'"
      ref="anchor"
      :href="!hasChildren ? item.href : undefined"
      :type="!hasChildren && item.href ? undefined : 'button'"
      role="menuitem"
      tabindex="-1"
      :aria-haspopup="hasChildren || undefined"
      :aria-expanded="hasChildren ? open : undefined"
      :aria-disabled="item.disabled || undefined"
      :disabled="!item.href && item.disabled"
      :aria-current="!hasChildren && selected === item.key ? 'page' : undefined"
      :title="compact ? item.label : undefined"
      :aria-label="compact ? item.label : undefined"
      class="at-menu__item"
      :class="{
        'at-menu__title': hasChildren,
        'at-menu__title--active': hasChildren && containsKey(item, selected),
        'at-menu__item--disabled': item.disabled,
        'at-menu__item--danger': !hasChildren && item.danger,
        'at-menu__item--selected': !hasChildren && selected === item.key,
      }"
      :style="!inFlyout && config.mode === 'inline' && !config.collapsed ? indent : undefined"
      @click="click"
      @keydown="triggerKey"
    >
      <span v-if="item.icon || $slots.icon" class="at-menu__icon"
        ><slot name="icon" :item="item">{{ item.icon }}</slot></span
      >
      <span v-else-if="compact && item.label" class="at-menu__icon at-menu__icon--initial">{{
        item.label.slice(0, 1)
      }}</span>
      <span class="at-menu__label"
        ><slot name="label" :item="item">{{ item.label }}</slot></span
      >
      <span v-if="hasChildren" class="at-menu__arrow"
        ><DataChevron :direction="!fly || horizontal ? 'down' : 'right'" :size="14"
      /></span>
    </component>
    <template v-if="hasChildren">
      <Teleport to="body" :disabled="!fly || inFlyout">
        <div
          v-if="!fly || open"
          :ref="
            (el) => {
              panel = fly ? (el as HTMLElement) : undefined;
            }
          "
          :class="
            fly
              ? [
                  'at-popup',
                  'at-menu__flyout',
                  'at-popup--' + (position?.placement.split('-')[0] ?? (horizontal ? 'bottom' : 'right')),
                ]
              : 'at-menu__inline-panel'
          "
          :aria-hidden="fly ? undefined : !open"
          :data-placement="fly ? position?.placement : undefined"
          :data-at-theme="fly ? configStyle.colorScheme : undefined"
          :lang="fly ? configStyle.locale : undefined"
          :style="
            fly
              ? {
                  ...themeStyle(configStyle),
                  top: (position?.top ?? 0) + 'px',
                  left: (position?.left ?? 0) + 'px',
                }
              : undefined
          "
          @mousedown="
            fly &&
              !['INPUT', 'TEXTAREA'].includes(($event.target as HTMLElement).tagName) &&
              $event.preventDefault()
          "
          @mouseenter="fly && schedule(true, 0)"
          @mouseleave="fly && schedule(false)"
        >
          <ul
            ref="list"
            role="menu"
            :class="fly ? 'at-menu__flyout-list' : 'at-menu__inline-list'"
            @keydown="fly && panelKey($event)"
          >
            <MenuBranch
              v-for="child in item.children"
              :key="child.key"
              :item="child"
              :depth="depth + 1"
              :config="config"
              :selected="selected"
              :opened="opened"
              :in-flyout="fly"
              :select="select"
              :toggle="toggle"
              :on-activate="fly ? close : onActivate"
            >
              <template v-if="$slots.label" #label="args"><slot name="label" v-bind="args" /></template>
              <template v-if="$slots.icon" #icon="args"><slot name="icon" v-bind="args" /></template>
            </MenuBranch>
          </ul>
        </div>
      </Teleport>
    </template>
  </li>
</template>
