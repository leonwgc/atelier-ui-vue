<script setup lang="ts">
import './styles/theme.css';
import './styles/input-password.css';
import { ref, computed } from 'vue';
import type { TextInputProps } from './internal/input-state';
import Input from './Input.vue';
import InputGlyph from './internal/InputGlyph.vue';
import { useInputModel } from './internal/input-state';
import { useLocale } from './locale';
const props = withDefaults(defineProps<TextInputProps & { visible?: boolean; defaultVisible?: boolean }>(), {
  visible: undefined,
});
const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string, event?: Event];
  'update:visible': [value: boolean];
  visibleChange: [value: boolean];
}>();
const fieldProps = computed(() => {
  const { visible, defaultVisible, ...field } = props;
  return field;
});
const field = ref<InstanceType<typeof Input> | null>(null);
const shown = useInputModel(
  () => props.visible,
  !!props.defaultVisible,
  (next) => {
    emit('update:visible', next);
    emit('visibleChange', next);
  },
);
const { t } = useLocale();
defineExpose({ focus: () => field.value?.focus(), blur: () => field.value?.blur() });
</script>

<template>
  <Input
    ref="field"
    v-bind="fieldProps"
    @update:model-value="emit('update:modelValue', $event)"
    @change="(value, event) => emit('change', value, event)"
    :type="shown ? 'text' : 'password'"
    :disabled="disabled"
  >
    <template v-if="$slots.prefix" #prefix><slot name="prefix" /></template>
    <template #suffix
      ><slot name="suffix">{{ suffix }}</slot
      ><button
        type="button"
        class="at-input-password__toggle"
        :disabled="disabled"
        :aria-label="t('input.showPassword')"
        :aria-pressed="shown"
        @mousedown.prevent
        @click="shown = !shown"
        ><InputGlyph name="eye" :crossed="shown" /></button
    ></template>
  </Input>
</template>
