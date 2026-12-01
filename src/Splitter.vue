<script lang="ts">
export interface SplitterProps {
  layout?: 'horizontal' | 'vertical';
  lazy?: boolean;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/splitter.css';
import {
  computed,
  ref,
  shallowRef,
  provide,
  watch,
  onMounted,
  onUpdated,
  onBeforeUnmount,
  nextTick,
} from 'vue';
import { splitKey, pixels, type PanelConfig } from './internal/splitter';
const props = withDefaults(defineProps<SplitterProps>(), { layout: 'horizontal' });
const emit = defineEmits<{ resizeStart: [number[]]; resize: [number[]]; resizeEnd: [number[]] }>();
const root = ref<HTMLElement>(),
  panels = shallowRef<PanelConfig[]>([]),
  sizes = ref<number[]>([]),
  total = ref(0),
  collapsed = ref<Record<number, number>>({}),
  preview = ref<number[]>(),
  active = ref<number>();
const horizontal = computed(() => props.layout === 'horizontal');
function reorder() {
  const sorted = [...panels.value].sort((a, b) =>
    a.el === b.el ? 0 : a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
  );
  if (sorted.some((p, i) => panels.value[i] !== p)) {
    const map = new Map(panels.value.map((p, i) => [p.id, sizes.value[i]]));
    sizes.value = sorted.map((p) => map.get(p.id) ?? 0);
    panels.value = sorted;
  }
}
function measure() {
  if (!root.value) return;
  const n = panels.value.length;
  const available = Math.max(
    0,
    (horizontal.value ? root.value.clientWidth : root.value.clientHeight) - 8 * Math.max(0, n - 1),
  );
  if (!available) return;
  if (available === total.value && sizes.value.length === n) return;
  const sum = sizes.value.reduce((a, b) => a + b, 0);
  if (sizes.value.length === n && sum > 0) sizes.value = sizes.value.map((v) => (v * available) / sum);
  else {
    const explicit = panels.value.map((p) => pixels(p.props.size ?? p.props.defaultSize, available));
    const used = explicit.reduce<number>((sum, v) => sum + (v ?? 0), 0),
      flex = explicit.filter((v) => v == null).length;
    sizes.value = explicit.map((v) => v ?? Math.max(0, available - used) / Math.max(1, flex));
  }
  total.value = available;
}
const resolved = computed(() =>
  panels.value.map((p, i) => pixels(p.props.size, total.value) ?? sizes.value[i] ?? 0),
);
const shown = computed(() => preview.value ?? resolved.value);
function delta(i: number, distance: number, base: number[]) {
  const left = panels.value[i].props,
    right = panels.value[i + 1].props,
    sum = base[i] + base[i + 1];
  const min = Math.max(
    pixels(left.min, total.value) ?? 0,
    sum - (pixels(right.max, total.value) ?? Infinity),
  );
  const max = Math.min(
    pixels(left.max, total.value) ?? Infinity,
    sum - (pixels(right.min, total.value) ?? 0),
  );
  const next = [...base];
  next[i] = Math.max(min, Math.min(max, base[i] + distance));
  next[i + 1] = sum - next[i];
  return next;
}
function commit(next: number[]) {
  sizes.value = next;
  collapsed.value = {};
  emit('resize', next);
}
let stopDrag: (() => void) | undefined;
function down(i: number, e: PointerEvent) {
  if (e.button !== 0) return;
  e.preventDefault();
  stopDrag?.();
  const origin = horizontal.value ? e.clientX : e.clientY,
    base = [...resolved.value];
  active.value = i;
  emit('resizeStart', base);
  function move(ev: PointerEvent) {
    const next = delta(i, (horizontal.value ? ev.clientX : ev.clientY) - origin, base);
    if (props.lazy) preview.value = next;
    else commit(next);
  }
  function up(ev: PointerEvent) {
    const next = delta(i, (horizontal.value ? ev.clientX : ev.clientY) - origin, base);
    cancel();
    commit(next);
    emit('resizeEnd', next);
  }
  function cancel() {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', cancel);
    active.value = undefined;
    preview.value = undefined;
    stopDrag = undefined;
  }
  stopDrag = cancel;
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', cancel);
}
function key(i: number, e: KeyboardEvent) {
  const grow = horizontal.value ? 'ArrowRight' : 'ArrowDown',
    shrink = horizontal.value ? 'ArrowLeft' : 'ArrowUp';
  if (e.key !== grow && e.key !== shrink) return;
  e.preventDefault();
  const next = delta(i, (e.key === grow ? 1 : -1) * (e.shiftKey ? 40 : 10), resolved.value);
  commit(next);
  emit('resizeEnd', next);
}
function toggle(i: number, side: 'start' | 'end') {
  const target = side === 'start' ? i : i + 1,
    other = side === 'start' ? i + 1 : i;
  const next = [...resolved.value],
    saved = collapsed.value[target];
  if (saved != null) {
    next[target] = saved;
    next[other] -= saved;
    delete collapsed.value[target];
  } else {
    collapsed.value[target] = next[target];
    next[other] += next[target];
    next[target] = 0;
  }
  sizes.value = next;
  emit('resize', next);
  emit('resizeEnd', next);
}
provide(splitKey, {
  register(panel) {
    panels.value = [...panels.value, panel];
    nextTick(measure);
    return () => {
      panels.value = panels.value.filter((p) => p !== panel);
      nextTick(measure);
    };
  },
  index: (id) => panels.value.findIndex((p) => p.id === id),
  size: (i) => shown.value[i],
  next: (i) => panels.value[i + 1]?.props,
  collapsed: (i) => collapsed.value[i] != null,
  active: (i) => active.value === i,
  horizontal: () => horizontal.value,
  total: () => total.value,
  toggle,
  down,
  key,
});
let observer: ResizeObserver | undefined;
onMounted(() => {
  measure();
  if (root.value && typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(measure);
    observer.observe(root.value);
  }
});
watch(horizontal, () => nextTick(measure));
onUpdated(reorder);
onBeforeUnmount(() => {
  observer?.disconnect();
  stopDrag?.();
});
</script>

<template>
  <div
    ref="root"
    class="at-splitter"
    :class="['at-splitter--' + layout, { 'at-splitter--resizing': active != null }]"
  >
    <slot />
  </div>
</template>
