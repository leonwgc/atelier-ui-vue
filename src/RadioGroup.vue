<script setup lang="ts">
import './styles/theme.css';
import './styles/radio.css';
import Radio from './Radio.vue';
import { useInputModel, useFieldId } from './internal/input-state';
import type { ChoiceOption } from './internal/choice';
const p = defineProps<{
  name?: string;
  options: ChoiceOption[];
  modelValue?: string;
  defaultValue?: string;
  disabled?: boolean;
}>();
const emit = defineEmits<{ 'update:modelValue': [value: string]; change: [value: string] }>();
const nameId = useFieldId('radio', () => p.name);
const current = useInputModel(
  () => p.modelValue,
  p.defaultValue ?? '',
  (next) => {
    emit('update:modelValue', next);
    emit('change', next);
  },
);
function select(value: string, checked: boolean) {
  current.value = value;
}
</script>

<template>
  <div class="at-choice-group" role="radiogroup">
    <Radio
      v-for="option in options"
      :key="option.value"
      :name="nameId"
      :value="option.value"
      :model-value="current === option.value"
      :disabled="disabled || option.disabled"
      @change="select(option.value, $event)"
      ><slot name="option" :option="option">{{ option.label }}</slot></Radio
    >
  </div>
</template>
