<script setup lang="ts">
import './styles/theme.css';
import './styles/checkbox.css';
import Checkbox from './Checkbox.vue';
import { useInputModel, useFieldId } from './internal/input-state';
import type { ChoiceOption } from './internal/choice';
const p = defineProps<{
  name?: string;
  options: ChoiceOption[];
  modelValue?: string[];
  defaultValue?: string[];
  disabled?: boolean;
}>();
const emit = defineEmits<{ 'update:modelValue': [value: string[]]; change: [value: string[]] }>();
const nameId = useFieldId('radio', () => p.name);
const current = useInputModel(
  () => p.modelValue,
  p.defaultValue ?? [],
  (next) => {
    emit('update:modelValue', next);
    emit('change', next);
  },
);
function select(value: string, checked: boolean) {
  current.value = checked ? [...current.value, value] : current.value.filter((x) => x !== value);
}
</script>

<template>
  <div class="at-choice-group" role="group">
    <Checkbox
      v-for="option in options"
      :key="option.value"
      :name="name"
      :value="option.value"
      :model-value="current.includes(option.value)"
      :disabled="disabled || option.disabled"
      @change="select(option.value, $event)"
      ><slot name="option" :option="option">{{ option.label }}</slot></Checkbox
    >
  </div>
</template>
