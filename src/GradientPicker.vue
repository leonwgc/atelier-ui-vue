<script setup lang="ts">
import './styles/theme.css';
import { computed } from 'vue';
import InputNumber from './InputNumber.vue';
import ColorPicker from './ColorPicker.vue';
import Button from './Button.vue';
import { useInputModel } from './internal/input-state';
import type { GradientColor } from './internal/color';
import { useLocale } from './locale';
import './styles/color-picker.css';
const p = defineProps<{
  modelValue?: GradientColor;
  defaultValue?: GradientColor;
  disabled?: boolean;
  label?: string;
}>();
const emit = defineEmits<{ 'update:modelValue': [value: GradientColor]; change: [value: GradientColor] }>();
const { t } = useLocale();
const gradient = useInputModel(
  () => p.modelValue,
  p.defaultValue ?? {
    angle: 90,
    stops: [
      { color: '#685cf6', percent: 0 },
      { color: '#9890ff', percent: 100 },
    ],
  },
  (v) => {
    emit('update:modelValue', v);
    emit('change', v);
  },
);
const ordered = computed(() => [...gradient.value.stops].sort((a, b) => a.percent - b.percent));
const background = computed(() =>
  ordered.value.length > 1
    ? 'linear-gradient(' +
      gradient.value.angle +
      'deg, ' +
      ordered.value.map((s) => s.color + ' ' + s.percent + '%').join(', ') +
      ')'
    : ordered.value[0]?.color,
);
function update(index: number, changes: Partial<GradientColor['stops'][number]>) {
  gradient.value = {
    ...gradient.value,
    stops: gradient.value.stops.map((s, i) => (i === index ? { ...s, ...changes } : s)),
  };
}
function add() {
  let widest = 0,
    percent = 50;
  for (let i = 1; i < ordered.value.length; i++) {
    const gap = ordered.value[i].percent - ordered.value[i - 1].percent;
    if (gap > widest) {
      widest = gap;
      percent = ordered.value[i - 1].percent + gap / 2;
    }
  }
  gradient.value = {
    ...gradient.value,
    stops: [
      ...gradient.value.stops,
      { color: ordered.value[0]?.color ?? '#685cf6', percent: Math.round(percent) },
    ],
  };
}
</script>

<template>
  <div class="at-gradient-picker" role="group" :aria-label="label ?? t('color.gradient')"
    ><div class="at-gradient-picker__preview" :style="{ background }" />
    <InputNumber
      :label="t('color.angle')"
      :min="0"
      :max="360"
      :model-value="gradient.angle"
      :disabled="disabled"
      @update:model-value="$event != null && (gradient = { ...gradient, angle: $event })"
    />
    <div v-for="(stop, i) in gradient.stops" :key="i" class="at-gradient-picker__stop"
      ><ColorPicker
        :label="t('color.stop', { number: i + 1 })"
        :model-value="stop.color"
        show-alpha
        :disabled="disabled"
        @update:model-value="update(i, { color: $event })"
      /><InputNumber
        :label="t('color.position', { number: i + 1 })"
        :min="0"
        :max="100"
        suffix="%"
        :disabled="disabled"
        :model-value="stop.percent"
        @update:model-value="$event != null && update(i, { percent: $event })"
      /><Button
        size="sm"
        :disabled="disabled || gradient.stops.length <= 2"
        :aria-label="t('common.removeItem', { name: t('color.stop', { number: i + 1 }) })"
        @click="gradient = { ...gradient, stops: gradient.stops.filter((_, index) => index !== i) }"
        >{{ t('common.remove') }}</Button
      ></div
    >
    <Button size="sm" :disabled="disabled" @click="add">{{ t('color.addStop') }}</Button>
  </div>
</template>
