<script setup lang="ts">
import './styles/theme.css';
import './styles/date-picker.css';
import { computed } from 'vue';
import Popover from './Popover.vue';
import Calendar from './Calendar.vue';
import Button from './Button.vue';
import { useInputModel } from './internal/input-state';
import { useLocale } from './locale';
const p = defineProps<{
  modelValue?: string[];
  defaultValue?: string[];
  disabled?: boolean;
  label?: string;
  disabledDate?: (date: Date) => boolean;
}>();
const emit = defineEmits<{ 'update:modelValue': [value: string[]]; change: [value: string[]] }>();
const current = useInputModel(
  () => p.modelValue,
  p.defaultValue ?? [],
  (n) => {
    emit('update:modelValue', n);
    emit('change', n);
  },
);
const { t } = useLocale();
const dates = computed(() =>
  current.value.map((key) => new Date(key + 'T00:00:00')).filter((d) => Number.isFinite(d.getTime())),
);
function toggle(d: Date) {
  const key = [
    String(d.getFullYear()).padStart(4, '0'),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-');
  current.value = current.value.includes(key)
    ? current.value.filter((v) => v !== key)
    : [...current.value, key];
}
</script>

<template>
  <Popover
    trigger="click"
    :disabled="disabled"
    :title="label ?? t('dateRange.chooseDates')"
    placement="bottom-start"
    overlay-class-name="at-date-picker__panel"
  >
    <Button :disabled="disabled" :aria-label="label ?? t('dateRange.chooseDates')">{{
      current.length ? current.join(', ') : (label ?? t('dateRange.chooseDates'))
    }}</Button>
    <template #content
      ><Calendar
        :fullscreen="false"
        :selected-dates="dates"
        :default-value="dates[0]"
        :disabled-date="disabledDate"
        @select="toggle"
        ><template v-if="$slots.cell" #cell="scope"><slot name="cell" v-bind="scope" /></template></Calendar
    ></template>
  </Popover>
</template>
