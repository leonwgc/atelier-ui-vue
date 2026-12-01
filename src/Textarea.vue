<script setup lang="ts">
import './styles/theme.css';
import './styles/textarea.css';
import { ref, nextTick, watchEffect, watchPostEffect } from 'vue';
import { useInputModel, useFieldId, fieldAttrs, type FieldProps } from './internal/input-state';
import InputField from './internal/InputField.vue';
defineOptions({ inheritAttrs: false });
const p = defineProps<
  FieldProps & {
    modelValue?: string;
    defaultValue?: string;
    showCount?: boolean;
    autoSize?: boolean | { minRows?: number; maxRows?: number };
    rows?: number;
    maxLength?: number | string;
    maxlength?: number | string;
    placeholder?: string;
  }
>();
const emit = defineEmits<{ 'update:modelValue': [value: string]; change: [value: string, event: Event] }>();
const id = useFieldId('textarea', () => p.id);
const area = ref<HTMLTextAreaElement | null>(null);
const current = useInputModel(
  () => p.modelValue,
  p.defaultValue ?? '',
  (v) => emit('update:modelValue', v),
);
function resize() {
  const el = area.value;
  if (!el || !p.autoSize) return;
  const css = getComputedStyle(el),
    line = parseFloat(css.lineHeight),
    padding = parseFloat(css.paddingTop) + parseFloat(css.paddingBottom),
    border = parseFloat(css.borderTopWidth) + parseFloat(css.borderBottomWidth);
  const opts = typeof p.autoSize === 'object' ? p.autoSize : {};
  const min = Math.max(1, opts.minRows || p.rows || 1);
  el.style.height = '0px';
  const content = Math.max(el.scrollHeight - padding, min * line),
    limit = opts.maxRows == null ? Infinity : Math.max(min, opts.maxRows) * line;
  el.style.height = Math.min(content, limit) + padding + border + 'px';
  el.style.overflowY = content > limit ? 'auto' : 'hidden';
}
watchPostEffect(() => {
  void current.value;
  void p.placeholder;
  resize();
});
watchEffect((clean) => {
  const el = area.value;
  if (!el) return;
  const form = el.form;
  const reset = () =>
    nextTick(() => {
      if (p.modelValue === undefined) current.value = p.defaultValue ?? '';
      el.value = current.value;
      resize();
    });
  form?.addEventListener('reset', reset);
  const height = el.style.height,
    overflow = el.style.overflowY;
  let width = el.clientWidth;
  const observer =
    p.autoSize && typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          if (el.clientWidth !== width) {
            width = el.clientWidth;
            resize();
          }
        })
      : null;
  observer?.observe(el);
  clean(() => {
    observer?.disconnect();
    form?.removeEventListener('reset', reset);
    el.style.height = height;
    el.style.overflowY = overflow;
  });
});
function input(e: Event) {
  const el = e.target as HTMLTextAreaElement;
  current.value = el.value;
  emit('change', el.value, e);
  nextTick(() => {
    el.value = current.value;
  });
}
defineExpose({ area, focus: () => area.value?.focus(), blur: () => area.value?.blur() });
</script>

<template>
  <InputField as="span" :id="id" :label="label" :hint="hint" :error="error" :class="$attrs.class">
    <textarea
      ref="area"
      v-bind="fieldAttrs($attrs)"
      :id="id"
      :class="['at-textarea', { 'at-textarea--error': error, 'at-textarea--auto': autoSize }]"
      :rows="rows"
      :maxlength="maxLength ?? maxlength"
      :placeholder="placeholder"
      :value="current"
      :disabled="disabled"
      :aria-invalid="error ? true : ($attrs['aria-invalid'] as boolean)"
      :aria-describedby="
        [$attrs['aria-describedby'], (hint || error) && id + '-description', showCount && id + '-count']
          .filter(Boolean)
          .join(' ') || undefined
      "
      @input="input"
    />
    <span v-if="showCount" :id="id + '-count'" class="at-field__count"
      >{{ current.length
      }}{{ (maxLength ?? maxlength) != null ? ' / ' + (maxLength ?? maxlength) : '' }}</span
    >
  </InputField>
</template>
