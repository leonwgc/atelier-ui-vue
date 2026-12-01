<script setup lang="ts">
import { ref, watchEffect, computed } from 'vue';
import type { CSSProperties } from 'vue';
import { getFloatingPosition, type FloatingPosition, type PopupPlacement } from './popupPosition';
import { useLocale } from '../locale';
import { useConfig, themeStyle } from '../config';
import '../styles/floating.css';
defineOptions({ inheritAttrs: false });
const props = withDefaults(
  defineProps<{
    open: boolean;
    anchor: HTMLElement | null;
    placement?: PopupPlacement;
    matchWidth?: boolean;
    gap?: number;
    inside?: HTMLElement | null;
  }>(),
  { placement: 'bottom-start' },
);
const emit = defineEmits<{ dismiss: [] }>();
const panel = ref<HTMLElement | null>(null);
const position = ref<FloatingPosition>();
const config = useConfig();
const theme = computed(() => config.colorScheme);

const locale = useLocale();
watchEffect(
  (onCleanup) => {
    const el = panel.value,
      anchor = props.anchor,
      placement = props.placement,
      matchWidth = props.matchWidth,
      gap = props.gap;
    if (!props.open || !el || !anchor) {
      position.value = undefined;
      return;
    }
    function update() {
      if (!el || !anchor) return;
      const width = matchWidth ? anchor.getBoundingClientRect().width : undefined;
      if (width != null) el.style.width = width + 'px';
      position.value = { ...getFloatingPosition(anchor, el, placement, gap), width };
    }
    function outside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !anchor?.contains(event.target) &&
        !el?.contains(event.target) &&
        !props.inside?.contains(event.target)
      )
        emit('dismiss');
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.defaultPrevented) emit('dismiss');
    }
    update();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    observer?.observe(anchor);
    observer?.observe(el);
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    onCleanup(() => {
      observer?.disconnect();
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    });
  },
  { flush: 'post' },
);
const style = computed<CSSProperties>(() =>
  position.value
    ? {
        ...themeStyle(config),
        top: position.value.top + 'px',
        left: position.value.left + 'px',
        width: position.value.width == null ? undefined : position.value.width + 'px',
      }
    : { visibility: 'hidden' },
);
function keepFocus(e: MouseEvent) {
  if (e.target instanceof HTMLElement && !['INPUT', 'TEXTAREA'].includes(e.target.tagName))
    e.preventDefault();
}
</script>

<template>
  <Teleport to="body"
    ><div
      v-if="open"
      ref="panel"
      :lang="locale.locale"
      :dir="config.direction"
      :data-at-theme="theme"
      :data-placement="position?.placement ?? placement"
      :class="['at-popup', 'at-popup--' + (position?.placement ?? placement).split('-')[0]]"
      :style="style"
      v-bind="$attrs"
      @mousedown="keepFocus"
      ><slot /></div
  ></Teleport>
</template>
