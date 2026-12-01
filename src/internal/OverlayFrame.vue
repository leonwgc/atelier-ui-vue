<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch, watchEffect, type CSSProperties } from 'vue';
import { useConfig, themeStyle } from '../config';
import { useLocale } from '../locale';
import { getFloatingPosition, type FloatingPosition } from './popupPosition';
import {
  isTopLayer,
  observePosition,
  overlayId,
  trackLayer,
  useClient,
  useOpenState,
} from './overlayLifecycle';
import type { OverlayProps, OverlayTrigger } from './overlayTypes';
import '../styles/theme.css';
import '../styles/floating.css';

interface Props extends OverlayProps {
  popupRole?: 'dialog' | 'alertdialog' | 'menu';
  triggerClass: string;
  panelClass: string;
  labelled?: boolean;
  matchWidth?: boolean;
  measureWrapper?: boolean;
  gap?: number;
}
const props = withDefaults(defineProps<Props>(), {
  trigger: 'click',
  placement: 'bottom',
  open: undefined,
  mouseEnterDelay: 80,
  mouseLeaveDelay: 120,
});
const emit = defineEmits<{
  (e: 'update:open', value: boolean): void;
  (e: 'triggerKey', event: KeyboardEvent): void;
  (e: 'ready'): void;
}>();
const mounted = useClient();
const config = useConfig();
const pack = useLocale();
const id = overlayId();
const wrapper = ref<HTMLElement | null>(null);
const anchor = ref<HTMLElement | null>(null);
const panel = ref<HTMLElement | null>(null);
const position = ref<FloatingPosition>();
const model = useOpenState(
  () => props.open,
  props.defaultOpen,
  (next) => emit('update:open', next),
);
const visible = computed(() => model.value && !props.disabled);
const positionAnchor = computed(() => (props.measureWrapper ? wrapper.value : anchor.value));
const triggerProps = computed(() => ({
  'aria-expanded': visible.value,
  'aria-controls': visible.value ? id : undefined,
  'aria-haspopup': props.popupRole === 'menu' ? ('menu' as const) : ('dialog' as const),
}));
const side = computed(() => position.value?.placement ?? props.placement);
const includes = (name: OverlayTrigger) =>
  Array.isArray(props.trigger) ? props.trigger.includes(name) : props.trigger === name;
let timer: ReturnType<typeof setTimeout> | undefined;
let restoring = false;
function clear() {
  clearTimeout(timer);
}
function setOpen(value: boolean, delay = 0) {
  clear();
  if (value && props.disabled) return;
  function update() {
    if (model.value !== value) model.value = value;
  }
  if (delay > 0) timer = setTimeout(update, delay);
  else update();
}
function restoreFocus() {
  restoring = true;
  anchor.value?.focus({ preventScroll: true });
  restoring = false;
}
defineExpose({ setOpen, restoreFocus, visible, id });
onBeforeUnmount(clear);
watch(
  wrapper,
  (el, _, cleanup) => {
    if (!el) return;
    function updateAnchor() {
      if (!el) return;
      anchor.value =
        el.querySelector<HTMLElement>(
          'button,a[href],input,textarea,select,summary,[tabindex]:not([tabindex="-1"])',
        ) ?? el;
    }
    updateAnchor();
    const observer = new MutationObserver(updateAnchor);
    observer.observe(el, { childList: true, subtree: true });
    cleanup(() => observer.disconnect());
  },
  { flush: 'post' },
);
watchEffect((cleanup) => {
  const el = anchor.value;
  if (!el) return;
  const aria = {
    'aria-expanded': String(visible.value),
    'aria-controls': visible.value ? id : null,
    'aria-haspopup': props.popupRole === 'alertdialog' ? 'dialog' : (props.popupRole ?? 'dialog'),
  };
  const prev = Object.keys(aria).map((key) => [key, el.getAttribute(key)] as const);
  for (const [key, value] of Object.entries(aria)) {
    if (value === null) el.removeAttribute(key);
    else el.setAttribute(key, value);
  }
  cleanup(() =>
    prev.forEach(([key, value]) => (value === null ? el.removeAttribute(key) : el.setAttribute(key, value))),
  );
});
watch(
  [positionAnchor, panel, () => props.placement, () => props.matchWidth, () => props.gap, () => props.overlayStyle?.width],
  ([target, floating], _, cleanup) => {
    if (!target || !floating) {
      position.value = undefined;
      return;
    }
    cleanup(
      observePosition([target, floating], () => {
        const width = props.matchWidth ? target.getBoundingClientRect().width : undefined;
        if (props.overlayStyle?.width === undefined) floating.style.width = width === undefined ? '' : width + 'px';
        position.value = { ...getFloatingPosition(target, floating, props.placement, props.gap), width };
      }),
    );
  },
  { flush: 'post' },
);
const positioned = computed(() => panel.value !== null && position.value !== undefined);
watch(
  positioned,
  async (ready) => {
    if (!ready) return;
    await nextTick();
    if (positioned.value) emit('ready');
  },
  { flush: 'post' },
);
watch(panel, (el, _, cleanup) => {
  if (!el) return;
  const untrack = trackLayer(el);
  function outside(event: PointerEvent) {
    if (!el?.contains(event.target as Node) && !wrapper.value?.contains(event.target as Node)) setOpen(false);
  }
  function escape(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !el || !isTopLayer(el)) return;
    if (el?.contains(document.activeElement)) restoreFocus();
    setOpen(false);
  }
  document.addEventListener('pointerdown', outside);
  document.addEventListener('keydown', escape);
  cleanup(() => {
    untrack();
    document.removeEventListener('pointerdown', outside);
    document.removeEventListener('keydown', escape);
  });
});
function keydown(event: KeyboardEvent) {
  emit('triggerKey', event);
  if (
    !event.defaultPrevented &&
    anchor.value === wrapper.value &&
    ['Enter', ' '].includes(event.key) &&
    includes('click')
  ) {
    event.preventDefault();
    setOpen(!visible.value);
  }
}
// Run the overlay action after the consumer's trigger handler, including handlers that stop bubbling.
function triggerClick(event: MouseEvent) {
  if (!includes('click') || props.disabled) return;
  const control = event.target instanceof HTMLElement ? event.target.closest(':disabled') : null;
  if (!control) queueMicrotask(() => setOpen(!visible.value));
}
function keepMenuFocus(event: MouseEvent) {
  if (
    props.popupRole === 'menu' &&
    event.target instanceof HTMLElement &&
    !event.target.matches('input,textarea')
  )
    event.preventDefault();
}
function blur(event: FocusEvent) {
  if (
    (includes('focus') || includes('hover')) &&
    !panel.value?.contains(event.relatedTarget as Node) &&
    !wrapper.value?.contains(event.relatedTarget as Node)
  )
    setOpen(false, props.mouseLeaveDelay);
}
function context(event: MouseEvent) {
  if (!props.disabled && includes('contextMenu')) {
    event.preventDefault();
    setOpen(true);
  }
}
const panelStyle = computed<CSSProperties>(() => ({
  ...themeStyle(config),
  top: (position.value?.top ?? -9999) + 'px',
  left: (position.value?.left ?? -9999) + 'px',
  opacity: position.value ? undefined : 0,
  pointerEvents: position.value ? undefined : 'none',
  ...props.overlayStyle,
}));
</script>

<template>
  <span
    ref="wrapper"
    v-bind="$attrs"
    :class="triggerClass"
    :role="anchor === wrapper ? 'button' : undefined"
    :tabindex="anchor === wrapper ? 0 : undefined"
    @click.capture="triggerClick"
    @contextmenu="context"
    @keydown.capture="keydown"
    @mouseenter="includes('hover') && setOpen(true, mouseEnterDelay)"
    @mouseleave="includes('hover') && setOpen(false, mouseLeaveDelay)"
    @focusin="!restoring && (includes('hover') || includes('focus')) && setOpen(true)"
    @focusout="blur"
  >
    <slot name="trigger" :open="visible" :trigger-props="triggerProps" />
  </span>
  <Teleport v-if="mounted && visible" to="body">
    <div
      ref="panel"
      :id="popupRole === 'menu' ? undefined : id"
      :role="popupRole === 'menu' ? undefined : popupRole"
      :aria-labelledby="labelled ? id + '-title' : undefined"
      :aria-modal="popupRole === 'alertdialog' ? false : undefined"
      :data-placement="side"
      :data-at-theme="config.colorScheme"
      :lang="pack.locale"
      :dir="config.direction"
      :class="['at-popup', 'at-popup--' + side.split('-')[0], panelClass, overlayClassName]"
      :style="panelStyle"
      @mouseenter="includes('hover') && clear()"
      @mouseleave="includes('hover') && setOpen(false, mouseLeaveDelay)"
      @mousedown="keepMenuFocus"
      @focusin="clear"
      @focusout="blur"
    >
      <slot :id="id" :set-open="setOpen" :restore-focus="restoreFocus" />
    </div>
  </Teleport>
</template>
