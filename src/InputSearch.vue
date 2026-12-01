<script setup lang="ts">
import './styles/theme.css';
import './styles/input-search.css';
import { ref, computed } from 'vue';
import type { TextInputProps } from './internal/input-state';
import Input from './Input.vue';
import InputGlyph from './internal/InputGlyph.vue';
import { useLocale } from './locale';
const props = defineProps<TextInputProps & { buttonLabel?: string; loading?: boolean }>();
const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string, event?: Event];
  search: [query: string];
}>();
const { t } = useLocale();
const fieldProps = computed(() => {
  const { buttonLabel, loading, ...field } = props;
  return field;
});
const field = ref<InstanceType<typeof Input> | null>(null);
function submit(e?: KeyboardEvent) {
  if (e && (e.key !== 'Enter' || e.isComposing || e.keyCode === 229 || e.defaultPrevented)) return;
  e?.preventDefault();
  if (!props.disabled && !props.loading) emit('search', field.value?.input?.value ?? '');
}
defineExpose({ focus: () => field.value?.focus(), blur: () => field.value?.blur() });
</script>

<template>
  <Input
    ref="field"
    v-bind="fieldProps"
    @update:model-value="emit('update:modelValue', $event)"
    @change="(value, event) => emit('change', value, event)"
    type="search"
    :disabled="disabled"
    @keydown="submit"
  >
    <template v-if="$slots.prefix" #prefix><slot name="prefix" /></template>
    <template #suffix
      ><slot name="suffix">{{ suffix }}</slot
      ><button
        type="button"
        class="at-input-search__action"
        :disabled="disabled || loading"
        :aria-busy="loading || undefined"
        :aria-label="buttonLabel || t('input.search')"
        @click="submit()"
        ><template v-if="loading">{{ t('common.loading') }}</template
        ><template v-else-if="buttonLabel">{{ buttonLabel }}</template
        ><InputGlyph v-else name="search" /></button
    ></template>
  </Input>
</template>
