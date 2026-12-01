<script setup lang="ts">
import './styles/theme.css';
import './styles/switch.css';
import { ref, nextTick } from 'vue';
import { useInputModel, fieldAttrs } from './internal/input-state';
defineOptions({ inheritAttrs: false });
const p = withDefaults(
  defineProps<{
    modelValue?: boolean;
    checked?: boolean;
    defaultChecked?: boolean;
    disabled?: boolean;
    loading?: boolean;
    checkedChildren?: string;
    unCheckedChildren?: string;
  }>(),
  { modelValue: undefined, checked: undefined },
);
const emit = defineEmits<{
  'update:modelValue': [checked: boolean];
  'update:checked': [checked: boolean];
  change: [checked: boolean, event: Event];
}>();
const input = ref<HTMLInputElement | null>(null);
const current = useInputModel(
  () => p.modelValue ?? p.checked,
  !!p.defaultChecked,
  (next) => {
    emit('update:modelValue', next);
    emit('update:checked', next);
  },
);
function change(e: Event) {
  const node = e.currentTarget as HTMLInputElement;
  current.value = node.checked;
  emit('change', node.checked, e);

  nextTick(() => {
    node.checked = current.value;
  });
}
defineExpose({ input, focus: () => input.value?.focus(), blur: () => input.value?.blur() });
</script>

<template>
  <label class="at-switch" :class="[$attrs.class, { 'at-switch--loading': loading }]">
    <input
      ref="input"
      v-bind="fieldAttrs($attrs)"
      type="checkbox"
      class="at-switch__input"
      :checked="current"
      :disabled="disabled || loading"
      role="switch"
      :aria-busy="loading || undefined"
      @change="change"
    />
    <span class="at-switch__track"
      ><span class="at-switch__thumb" /><span class="at-switch__label at-switch__label--on"
        ><slot name="checkedChildren">{{ checkedChildren }}</slot></span
      ><span class="at-switch__label at-switch__label--off"
        ><slot name="unCheckedChildren">{{ unCheckedChildren }}</slot></span
      ></span
    >
  </label>
</template>
