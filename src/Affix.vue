<script setup lang="ts">
import './styles/theme.css';
import './styles/affix.css';
import { ref, watch, type CSSProperties } from 'vue';
const props = defineProps<{
  offsetTop?: number;
  offsetBottom?: number;
  target?: () => HTMLElement | Window | null;
}>();
const emit = defineEmits<{ (e: 'change', fixed: boolean): void }>();
const holder = ref<HTMLElement | null>(null);
const content = ref<HTMLElement | null>(null);
const fixed = ref<CSSProperties>();
const placeholder = ref<CSSProperties>();
watch(
  [
    holder,
    content,
    () => (holder.value ? props.target?.() : undefined),
    () => props.offsetTop,
    () => props.offsetBottom,
  ],
  ([el, child, target], _, cleanup) => {
    if (!el || !child) return;
    const container = target ?? window;
    function measure() {
      if (!el || !child) return;
      const bounds =
        container instanceof Window
          ? { top: 0, bottom: window.innerHeight }
          : container.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      const height = child.getBoundingClientRect().height;
      const top = bounds.top + (props.offsetTop ?? 0);
      const bottom = bounds.bottom - (props.offsetBottom ?? 0);
      const edge =
        props.offsetBottom != null
          ? rect.top + height > bottom
            ? { bottom: innerHeight - bottom + 'px' }
            : undefined
          : rect.top < top
            ? { top: top + 'px' }
            : undefined;
      if (Boolean(edge) !== Boolean(fixed.value)) emit('change', Boolean(edge));
      fixed.value = edge
        ? { position: 'fixed', ...edge, left: rect.left + 'px', width: rect.width + 'px', zIndex: 10 }
        : undefined;
      placeholder.value = edge ? { width: rect.width + 'px', height: height + 'px' } : undefined;
    }
    measure();
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(measure);
    observer?.observe(child);
    container.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    cleanup(() => {
      observer?.disconnect();
      container.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    });
  },
  { flush: 'post' },
);
</script>

<template>
  <div ref="holder" class="at-affix" :class="{ 'at-affix--fixed': !!fixed }" :style="placeholder">
    <div ref="content" class="at-affix__content" :style="fixed"><slot /></div>
  </div>
</template>
