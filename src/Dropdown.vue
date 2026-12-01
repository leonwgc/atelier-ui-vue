<script setup lang="ts">
import './styles/theme.css';
import './styles/dropdown.css';
import { computed, ref, watch } from 'vue';
import OverlayFrame from './internal/OverlayFrame.vue';
import DropdownRows from './internal/DropdownRows.vue';
import type { OverlayProps, DropdownItem } from './internal/overlayTypes';
interface Props extends OverlayProps {
  items: DropdownItem[];
  showArrow?: boolean;
  matchTriggerWidth?: boolean;
  menuClassName?: string;
}
const props = withDefaults(defineProps<Props>(), {
  open: undefined,
  placement: 'bottom-start',
  trigger: 'click',
});
const emit = defineEmits<{
  (e: 'update:open', value: boolean): void;
  (e: 'select', key: string, item: DropdownItem): void;
}>();
const frame = ref<InstanceType<typeof OverlayFrame>>();
const menu = ref<HTMLElement | null>(null);
const active = ref<string>();
let hadFocus = false;
function flatten(items: DropdownItem[]): DropdownItem[] {
  return items.flatMap((item) =>
    item.type === 'group' ? flatten(item.children ?? []) : item.type === 'divider' ? [] : [item],
  );
}
const actions = computed(() => flatten(props.items));
const indices = computed(() => new Map(actions.value.map((item, i) => [item.key, i])));
const enabled = computed(() => actions.value.filter((item) => !item.disabled));
let keyboardRequest: 'first' | 'last' | undefined;
function focusMenu(element: HTMLElement) {
  element.focus({ preventScroll: true });
  active.value = (keyboardRequest === 'last' ? enabled.value.at(-1) : enabled.value[0])?.key;
  keyboardRequest = undefined;
}
watch(
  menu,
  (element) => {
    if (element) return;
    active.value = undefined;
    if (hadFocus && document.activeElement === document.body) frame.value?.restoreFocus();
    hadFocus = false;
  },
  { flush: 'post' },
);
function focusReadyMenu() {
  if (keyboardRequest && menu.value) focusMenu(menu.value);
}
function select(item: DropdownItem) {
  if (item.disabled) return;
  item.onClick?.(item);
  emit('select', item.key, item);
  frame.value?.setOpen(false);
  if (hadFocus) frame.value?.restoreFocus();
  hadFocus = false;
}
function triggerKey(event: KeyboardEvent) {
  if (props.disabled) return;
  if (
    !['ArrowDown', 'ArrowUp'].includes(event.key) &&
    (!['Enter', ' '].includes(event.key) || frame.value?.visible)
  )
    return;
  event.preventDefault();
  keyboardRequest = event.key === 'ArrowUp' ? 'last' : 'first';
  frame.value?.setOpen(true);
  if (menu.value) focusMenu(menu.value);
  else
    queueMicrotask(() => {
      if (!frame.value?.visible) keyboardRequest = undefined;
    });
}
function menuKey(event: KeyboardEvent) {
  const list = enabled.value;
  const index = list.findIndex((item) => item.key === active.value);
  switch (event.key) {
    case 'ArrowDown':
      active.value = list[(index + 1) % list.length]?.key;
      break;
    case 'ArrowUp':
      active.value = list[index < 0 ? list.length - 1 : (index - 1 + list.length) % list.length]?.key;
      break;
    case 'Home':
      active.value = list[0]?.key;
      break;
    case 'End':
      active.value = list.at(-1)?.key;
      break;
    case 'Enter':
    case ' ':
      if (list[index]) select(list[index]);
      break;
    case 'Tab':
      frame.value?.restoreFocus();
      hadFocus = false;
      frame.value?.setOpen(false);
      return;
    default: {
      if (event.key.length === 1 && event.key.trim()) {
        const match = [...list.slice(index + 1), ...list.slice(0, index + 1)].find(
          (item) =>
            typeof item.label === 'string' &&
            item.label.toLocaleLowerCase().startsWith(event.key.toLocaleLowerCase()),
        );
        if (match) active.value = match.key;
      }
      return;
    }
  }
  event.preventDefault();
}
</script>

<template>
  <OverlayFrame
    ref="frame"
    :open="open"
    :default-open="defaultOpen"
    :disabled="disabled"
    :trigger="trigger"
    :placement="placement"
    :overlay-class-name="overlayClassName"
    :overlay-style="overlayStyle"
    :mouse-enter-delay="mouseEnterDelay"
    :mouse-leave-delay="mouseLeaveDelay"
    popup-role="menu"
    trigger-class="at-dropdown__trigger-wrap"
    panel-class="at-dropdown__panel"
    :match-width="matchTriggerWidth"
    :measure-wrapper="showArrow"
    @ready="focusReadyMenu"
    @trigger-key="triggerKey"
    @update:open="emit('update:open', $event)"
  >
    <template #trigger="{ open: shown, triggerProps }">
      <span
        v-if="showArrow"
        class="at-dropdown__trigger-arrow"
        :class="{ 'at-dropdown__trigger-arrow--open': shown }"
      >
        <slot :open="shown" :trigger-props="triggerProps" /><svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>
      <slot v-else :open="shown" :trigger-props="triggerProps" />
    </template>
    <template #default="{ id }">
      <ul
        ref="menu"
        :id="id"
        role="menu"
        tabindex="-1"
        class="at-dropdown__menu"
        :class="menuClassName"
        :aria-activedescendant="active === undefined ? undefined : id + '-item-' + indices.get(active)"
        @focus="hadFocus = true"
        @keydown="menuKey"
      >
        <DropdownRows
          :items="items"
          :menu-id="id"
          :active="active"
          :indices="indices"
          @activate="active = $event.key"
          @select="select"
        >
          <template v-if="$slots.item" #item="scope"><slot name="item" v-bind="scope" /></template>
        </DropdownRows>
      </ul>
    </template>
  </OverlayFrame>
</template>
