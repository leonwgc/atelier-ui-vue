<script setup lang="ts">
import './styles/theme.css';
import './styles/slider.css';
import { computed, ref, onBeforeUnmount } from 'vue';
import { useFieldId, useInputModel, type FieldSize } from './internal/input-state';
import type { SliderValue, SliderMarks } from './internal/choice';
import { useLocale } from './locale';
import { clamp } from './utils';
const p = withDefaults(
  defineProps<{
    modelValue?: SliderValue;
    defaultValue?: SliderValue;
    min?: number;
    max?: number;
    step?: number | null;
    range?: boolean;
    marks?: SliderMarks;
    tooltip?: 'auto' | 'always' | 'none';
    tooltipFormatter?: (v: number) => string | number;
    disabled?: boolean;
    vertical?: boolean;
    size?: FieldSize;
    label?: string;
    showValue?: boolean;
    included?: boolean;
  }>(),
  { min: 0, max: 100, step: 1, tooltip: 'auto', size: 'md', included: true },
);
const emit = defineEmits<{
  'update:modelValue': [value: SliderValue];
  change: [value: SliderValue];
  changeComplete: [value: SliderValue];
}>();
const { t } = useLocale(),
  id = useFieldId('slider', () => undefined),
  rail = ref<HTMLElement | null>(null),
  hover = ref(false),
  drag = ref<number | null>(null);
const current = useInputModel<SliderValue>(
  () => p.modelValue,
  p.defaultValue ?? (p.range ? [p.min, p.min] : p.min),
  (v) => {
    emit('update:modelValue', v);
    emit('change', v);
  },
);
const pair = (v: SliderValue): [number, number] =>
  Array.isArray(v) ? [Math.min(...v), Math.max(...v)] : [v, v];
const points = computed(() =>
  p.range ? pair(current.value) : [Array.isArray(current.value) ? current.value[0] : current.value],
);
const marks = computed(() =>
  Object.keys(p.marks ?? {})
    .map(Number)
    .filter((n) => n >= p.min && n <= p.max)
    .sort((a, b) => a - b),
);
const lo = computed(() => (p.range || !p.included ? points.value[0] : p.min)),
  hi = computed(() => points.value[points.value.length - 1]);
const percent = (v: number) => ((v - p.min) / (p.max - p.min || 1)) * 100;
const pos = (v: number) => (p.vertical ? { bottom: percent(v) + '%' } : { left: percent(v) + '%' });
const fmt = (n: number) => p.tooltipFormatter?.(n) ?? n;
function snap(raw: number) {
  const n = clamp(raw, p.min, p.max);
  if (p.step == null) {
    return marks.value.length ? marks.value.reduce((x, y) => (Math.abs(y - n) < Math.abs(x - n) ? y : x)) : n;
  }
  return Number(
    clamp(Math.round((n - p.min) / p.step) * p.step + p.min, p.min, p.max).toFixed(
      String(p.step).split('.')[1]?.length ?? 0,
    ),
  );
}
function update(i: number, n: number) {
  let v: SliderValue = n;
  if (p.range) {
    v = pair(current.value);
    v[i] = n;
    v.sort((a, b) => a - b);
  }
  current.value = v;
  return v;
}
function mark(n: number) {
  const value = p.marks?.[n];
  return typeof value === 'object' ? value : { label: value, style: undefined };
}
function nearest(n: number) {
  const [a, b] = pair(current.value);
  return p.range && Math.abs(b - n) < Math.abs(a - n) ? 1 : 0;
}
function valueAt(e: PointerEvent) {
  const r = rail.value!.getBoundingClientRect();
  return snap(
    p.min +
      clamp(p.vertical ? 1 - (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width, 0, 1) *
        (p.max - p.min),
  );
}
let last: SliderValue;
function move(e: PointerEvent) {
  if (drag.value != null) last = update(drag.value, valueAt(e));
}
function stop() {
  window.removeEventListener('pointermove', move);
  window.removeEventListener('pointerup', finish);
  window.removeEventListener('pointercancel', finish);
  drag.value = null;
}
function finish() {
  stop();
  emit('changeComplete', last);
}
function start(e: PointerEvent, index?: number) {
  if (p.disabled || e.button !== 0) return;
  e.preventDefault();
  const n = valueAt(e);
  drag.value = index ?? nearest(n);
  last = index == null ? update(drag.value, n) : current.value;
  rail.value?.querySelectorAll<HTMLElement>('[role=slider]')[drag.value]?.focus();
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', finish);
  window.addEventListener('pointercancel', finish);
}
onBeforeUnmount(() => {
  if (typeof window !== 'undefined') stop();
});
function key(e: KeyboardEvent, i: number) {
  if (p.disabled) return;
  const n = points.value[i],
    unit = p.step ?? (marks.value.length ? undefined : 1);
  const bump = (dir: number) =>
    unit == null
      ? (marks.value[clamp(marks.value.indexOf(n) + dir, 0, marks.value.length - 1)] ?? n)
      : snap(n + dir * unit);
  let v: number;
  switch (e.key) {
    case 'ArrowRight':
    case 'ArrowUp':
      v = bump(1);
      break;
    case 'ArrowLeft':
    case 'ArrowDown':
      v = bump(-1);
      break;
    case 'Home':
      v = p.min;
      break;
    case 'End':
      v = p.max;
      break;
    case 'PageUp':
      v = snap(n + (p.max - p.min) / 10);
      break;
    case 'PageDown':
      v = snap(n - (p.max - p.min) / 10);
      break;
    default:
      return;
  }
  e.preventDefault();
  emit('changeComplete', update(i, v));
}
const name = computed(() => p.label ?? t('slider.label'));
</script>

<template>
  <div
    :class="[
      'at-slider',
      'at-slider--' + size,
      {
        'at-slider--vertical': vertical,
        'at-slider--disabled': disabled,
        'at-slider--dragging': drag != null,
        'at-slider--with-marks': marks.length,
      },
    ]"
  >
    <span v-if="showValue" class="at-slider__header"
      ><span :id="id + '-label'">{{ name }}</span
      ><output>{{ range ? points.join(' – ') : points[0] }}</output></span
    >
    <div class="at-slider__control" @mouseenter="hover = true" @mouseleave="hover = false"
      ><div ref="rail" class="at-slider__rail" @pointerdown="start($event)">
        <div
          v-if="included"
          class="at-slider__track"
          :style="{ ...pos(lo), [vertical ? 'height' : 'width']: percent(hi) - percent(lo) + '%' }"
        />
        <span
          v-for="n in marks"
          :key="n"
          :class="['at-slider__dot', included && n >= lo && n <= hi && 'at-slider__dot--active']"
          :style="pos(n)"
        />
        <div
          v-for="(n, i) in points"
          :key="i"
          :class="['at-slider__handle', drag === i && 'at-slider__handle--active']"
          :style="pos(n)"
          role="slider"
          :tabindex="disabled ? -1 : 0"
          :aria-label="range ? t(i ? 'slider.end' : 'slider.start', { label: name }) : name"
          :aria-labelledby="showValue && !range ? id + '-label' : undefined"
          :aria-valuemin="range && i === 1 ? points[0] : min"
          :aria-valuemax="range && !i ? points[1] : max"
          :aria-valuenow="n"
          :aria-valuetext="String(fmt(n))"
          :aria-orientation="vertical ? 'vertical' : 'horizontal'"
          :aria-disabled="disabled || undefined"
          @pointerdown.stop="start($event, i)"
          @keydown="key($event, i)"
        >
          <span
            v-if="tooltip !== 'none'"
            :class="[
              'at-slider__tooltip',
              (tooltip === 'always' || hover || drag != null) && 'at-slider__tooltip--visible',
            ]"
            aria-hidden="true"
            ><slot name="tooltip" :value="n">{{ fmt(n) }}</slot></span
          >
        </div></div
      >
      <div v-if="p.marks" class="at-slider__marks"
        ><span
          v-for="n in marks"
          :key="n"
          :class="['at-slider__mark', included && n >= lo && n <= hi && 'at-slider__mark--active']"
          :style="{ ...pos(n), ...mark(n).style }"
          @click="!disabled && update(nearest(n), n)"
          ><slot name="mark" :value="n" :mark="mark(n)">{{ mark(n).label }}</slot></span
        ></div
      >
    </div>
  </div>
</template>
