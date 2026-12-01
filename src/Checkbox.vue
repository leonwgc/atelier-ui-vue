<script setup lang="ts">
import './styles/theme.css';
import './styles/checkbox.css';
import { ref, nextTick } from 'vue';
import { useInputModel, fieldAttrs } from './internal/input-state';
defineOptions({ inheritAttrs: false });
const p = withDefaults(
  defineProps<{
    modelValue?: boolean;
    checked?: boolean;
    defaultChecked?: boolean;
    disabled?: boolean;
    indeterminate?: boolean;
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
  node.indeterminate = !!p.indeterminate;
  nextTick(() => {
    node.checked = current.value;
  });
}
defineExpose({ input, focus: () => input.value?.focus(), blur: () => input.value?.blur() });
</script>

<template>
  <label class="at-check" :class="[$attrs.class]">
    <input
      ref="input"
      v-bind="fieldAttrs($attrs)"
      type="checkbox"
      class="at-check__input"
      :checked="current"
      :disabled="disabled"
      :indeterminate="indeterminate"
      @change="change"
    />
    <span class="at-check__box" aria-hidden="true" /><span v-if="$slots.default"><slot /></span>
  </label>
</template>
