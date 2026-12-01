<script setup lang="ts">
import './styles/theme.css';
import './styles/date-picker.css';
import { ref, nextTick } from 'vue';
import { useInputModel, useFieldId, fieldAttrs, type FieldProps } from './internal/input-state';
import { useLocale } from './locale';
defineOptions({ inheritAttrs: false });
const p = withDefaults(
  defineProps<
    FieldProps & {
      picker?: 'date' | 'month' | 'week' | 'datetime-local';
      modelValue?: string;
      defaultValue?: string;
    }
  >(),
  { picker: 'date' },
);
const emit = defineEmits<{ 'update:modelValue': [value: string]; change: [value: string] }>();
const id = useFieldId('date', () => p.id),
  locale = useLocale();
const current = useInputModel(
  () => p.modelValue,
  p.defaultValue ?? '',
  (v) => {
    emit('update:modelValue', v);
    emit('change', v);
  },
);
function update(e: Event) {
  const el = e.target as HTMLInputElement;
  current.value = el.value;
  nextTick(() => (el.value = current.value));
}
</script>

<template>
  <div class="at-date-picker" :class="$attrs.class">
    <label v-if="label || $slots.label" :for="id" class="at-date-picker__label"
      ><slot name="label">{{ label }}</slot></label
    >
    <input
      v-bind="fieldAttrs($attrs)"
      :lang="locale.locale"
      :id="id"
      :type="picker"
      :class="['at-date-picker__input', error && 'at-date-picker__input--error']"
      :aria-invalid="!!error || undefined"
      :aria-describedby="hint || error ? id + '-help' : undefined"
      :disabled="disabled"
      :value="current"
      @input="update"
    />
    <span
      v-if="hint || error"
      :id="id + '-help'"
      :class="['at-date-picker__help', error && 'at-date-picker__help--error']"
      >{{ error ?? hint }}</span
    >
  </div>
</template>
