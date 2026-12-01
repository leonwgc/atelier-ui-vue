<script setup lang="ts">
import './styles/theme.css';
import './styles/rate.css';
import { ref, computed } from 'vue';
import { useInputModel, type FieldSize } from './internal/input-state';
import { useLocale } from './locale';
import InputGlyph from './internal/InputGlyph.vue';
import { clamp } from './utils';
const p = withDefaults(
  defineProps<{
    modelValue?: number;
    defaultValue?: number;
    count?: number;
    allowHalf?: boolean;
    allowClear?: boolean;
    disabled?: boolean;
    size?: FieldSize;
    character?: string;
    tooltips?: string[];
    label?: string;
  }>(),
  { count: 5, allowClear: true, size: 'md' },
);
const emit = defineEmits<{
  'update:modelValue': [value: number];
  change: [value: number];
  hoverChange: [value: number | null];
}>();
const { t } = useLocale(),
  hover = ref<number | null>(null);
const current = useInputModel(
  () => p.modelValue,
  p.defaultValue ?? 0,
  (v) => {
    emit('update:modelValue', v);
    emit('change', v);
  },
);
const fill = (i: number) => clamp((hover.value ?? current.value) - (i - 1), 0, 1);
function position(e: PointerEvent, i: number) {
  const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
  return p.allowHalf && e.clientX - box.left < box.width / 2 ? i - 0.5 : i;
}
function over(n: number | null) {
  if (!p.disabled) {
    hover.value = n;
    emit('hoverChange', n);
  }
}
function pick(n: number) {
  if (!p.disabled) current.value = p.allowClear && n === current.value ? 0 : n;
}
function key(e: KeyboardEvent) {
  if (p.disabled) return;
  const step = p.allowHalf ? 0.5 : 1;
  const next = {
    ArrowRight: current.value + step,
    ArrowUp: current.value + step,
    ArrowLeft: current.value - step,
    ArrowDown: current.value - step,
    Home: step,
    End: p.count,
  }[e.key];
  if (next != null) {
    e.preventDefault();
    current.value = clamp(next, 0, p.count);
  }
}
</script>

<template>
  <div :class="['at-rate', 'at-rate--' + size, disabled && 'at-rate--disabled']">
    <div
      class="at-rate__stars"
      role="slider"
      :tabindex="disabled ? -1 : 0"
      :aria-label="label ?? t('rate.label')"
      :aria-valuemin="0"
      :aria-valuemax="count"
      :aria-valuenow="current"
      :aria-valuetext="tooltips?.[Math.ceil(current) - 1] ?? t('rate.stars', { count: current })"
      :aria-disabled="disabled || undefined"
      @keydown="key"
      @mouseleave="over(null)"
    >
      <span
        v-for="i in count"
        :key="i"
        aria-hidden="true"
        :class="[
          'at-rate__star',
          {
            'at-rate__star--active': fill(i) === 1,
            'at-rate__star--half': fill(i) > 0 && fill(i) < 1,
            'at-rate__star--hover': hover != null && fill(i) > 0,
            'at-rate__star--selected': current > i - 1,
          },
        ]"
        @pointermove="over(position($event, i))"
        @pointerdown="pick(position($event, i))"
      >
        <span
          v-for="layer in ['base', 'fill']"
          :key="layer"
          :class="'at-rate__' + layer"
          :style="layer === 'fill' ? { width: fill(i) * 100 + '%' } : undefined"
          ><slot name="character" :index="i"
            ><template v-if="character">{{ character }}</template
            ><InputGlyph v-else name="star" :size="size === 'sm' ? 18 : size === 'lg' ? 32 : 26" /></slot
        ></span>
      </span> </div
    ><span v-if="tooltips" class="at-rate__caption" aria-live="polite">{{
      tooltips[Math.ceil(hover ?? current) - 1] ?? tooltips[Math.ceil(current) - 1] ?? ''
    }}</span>
  </div>
</template>
