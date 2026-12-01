<script setup lang="ts">
import './styles/theme.css';
import TimePicker from './TimePicker.vue';
import { parseTime, formatTime, type TimeFormat, type TimeRange } from './internal/time';
import { useInputModel } from './internal/input-state';
import { useLocale } from './locale';
import './styles/time-picker.css';
const p = defineProps<{
  modelValue?: TimeRange;
  defaultValue?: TimeRange;
  labels?: [string, string];
  minTime?: string;
  maxTime?: string;
  disabled?: boolean;
  format?: TimeFormat;
}>();
const emit = defineEmits<{ 'update:modelValue': [value: TimeRange]; change: [value: TimeRange] }>();
const current = useInputModel<TimeRange>(
  () => p.modelValue,
  p.defaultValue ?? [null, null],
  (n) => {
    emit('update:modelValue', n);
    emit('change', n);
  },
);
const { t } = useLocale();
function bound(a: string | null, b: string | undefined, min: boolean) {
  const x = parseTime(a),
    y = parseTime(b);
  if (!x) return b;
  if (!y) return a ?? undefined;
  return formatTime(x, 'HH:mm:ss') < formatTime(y, 'HH:mm:ss') === min ? (a ?? undefined) : b;
}
</script>

<template>
  <div class="at-time-range">
    <TimePicker
      :label="labels?.[0] ?? t('timeRange.start')"
      :model-value="current[0]"
      :min-time="minTime"
      :max-time="bound(current[1], maxTime, true)"
      :format="format"
      :disabled="disabled"
      @update:model-value="current = [$event, current[1]]"
    />
    <TimePicker
      :label="labels?.[1] ?? t('timeRange.end')"
      :model-value="current[1]"
      :min-time="bound(current[0], minTime, false)"
      :max-time="maxTime"
      :format="format"
      :disabled="disabled"
      @update:model-value="current = [current[0], $event]"
    />
  </div>
</template>
