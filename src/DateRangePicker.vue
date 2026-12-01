<script setup lang="ts">
import './styles/theme.css';
import './styles/date-picker.css';
import DatePicker from './DatePicker.vue';
import { useInputModel } from './internal/input-state';
import { useLocale } from './locale';
type Range = [string, string];
const p = defineProps<{
  modelValue?: Range;
  defaultValue?: Range;
  labels?: [string, string];
  min?: string;
  max?: string;
  disabled?: boolean;
  picker?: 'date' | 'month' | 'week' | 'datetime-local';
}>();
const emit = defineEmits<{ 'update:modelValue': [value: Range]; change: [value: Range] }>();
const current = useInputModel<Range>(
  () => p.modelValue,
  p.defaultValue ?? ['', ''],
  (n) => {
    emit('update:modelValue', n);
    emit('change', n);
  },
);
const { t } = useLocale();
</script>

<template>
  <div class="at-date-range">
    <DatePicker
      :label="labels?.[0] ?? t('dateRange.start')"
      :model-value="current[0]"
      :min="min"
      :max="current[1] && (!max || current[1] < max) ? current[1] : max"
      :picker="picker"
      :disabled="disabled"
      @update:model-value="current = [$event, current[1]]"
    />
    <DatePicker
      :label="labels?.[1] ?? t('dateRange.end')"
      :model-value="current[1]"
      :min="current[0] && (!min || current[0] > min) ? current[0] : min"
      :max="max"
      :picker="picker"
      :disabled="disabled"
      @update:model-value="current = [current[0], $event]"
    />
  </div>
</template>
