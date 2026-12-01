<script setup lang="ts">
import './styles/theme.css';
import './styles/input.css';
import { ref, nextTick } from 'vue';
import { useInputModel, useFieldId, fieldAttrs, type TextInputProps } from './internal/input-state';
import InputField from './internal/InputField.vue';
import { useLocale } from './locale';
defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps<TextInputProps>(), { size: 'md', variant: 'outlined' });
const emit = defineEmits<{ 'update:modelValue': [value: string]; change: [value: string, event?: Event] }>();
const { t } = useLocale();
const input = ref<HTMLInputElement | null>(null);
const inputId = useFieldId('input', () => props.id);
const current = useInputModel<string>(
  () => (props.modelValue == null ? undefined : String(props.modelValue)),
  String(props.defaultValue ?? ''),
  (next) => emit('update:modelValue', next),
);
function setText(value: string, e?: Event) {
  current.value = value;
  emit('change', value, e);
  nextTick(() => {
    if (input.value) input.value.value = current.value;
  });
}
defineExpose({ input, focus: () => input.value?.focus(), blur: () => input.value?.blur() });
</script>

<template>
  <InputField :id="inputId" :label="label" :hint="hint" :error="error" :class="$attrs.class">
    <div
      :class="[
        'at-input-wrap',
        'at-input-wrap--' + size,
        'at-input-wrap--' + variant,
        { 'at-input-wrap--error': error, 'at-input-wrap--disabled': disabled },
      ]"
    >
      <span v-if="prefix || $slots.prefix" class="at-input-wrap__adornment"
        ><slot name="prefix">{{ prefix }}</slot></span
      >
      <input
        ref="input"
        v-bind="fieldAttrs($attrs)"
        :id="inputId"
        class="at-input"
        :value="current"
        :maxlength="maxLength ?? maxlength"
        :disabled="disabled"
        :aria-invalid="!!error || undefined"
        :aria-describedby="
          [
            $attrs['aria-describedby'],
            (hint || error) && inputId + '-description',
            showCount && inputId + '-count',
          ]
            .filter(Boolean)
            .join(' ') || undefined
        "
        @input="setText(($event.target as HTMLInputElement).value, $event)"
      />
      <button
        v-if="clearable && current.length && !disabled"
        type="button"
        class="at-input-wrap__clear"
        :aria-label="t('common.clearInput')"
        @click="setText('')"
        >×</button
      >
      <span v-if="showCount" :id="inputId + '-count'" class="at-field__count"
        >{{ current.length
        }}{{ (maxLength ?? maxlength) != null ? ' / ' + (maxLength ?? maxlength) : '' }}</span
      >
      <span v-if="suffix || $slots.suffix" class="at-input-wrap__adornment"
        ><slot name="suffix">{{ suffix }}</slot></span
      >
    </div>
  </InputField>
</template>
