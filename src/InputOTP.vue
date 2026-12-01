<script setup lang="ts">
import './styles/theme.css';
import './styles/input-otp.css';
import { computed, ref, nextTick, onMounted } from 'vue';
import { useInputModel } from './internal/input-state';
import { useLocale } from './locale';
const props = withDefaults(
  defineProps<{
    modelValue?: string;
    defaultValue?: string;
    length?: number;
    disabled?: boolean;
    autoFocus?: boolean;
    ariaLabel?: string;
  }>(),
  { length: 6 },
);
const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string];
  complete: [value: string];
}>();
const { t } = useLocale();
const root = ref<HTMLElement | null>(null);
const count = computed(() => Math.max(1, Math.floor(props.length)));
const label = computed(() => props.ariaLabel ?? t('inputOTP.label'));
const clean = (raw: string) => raw.replace(/\D/g, '').slice(0, count.value);
const current = useInputModel(
  () => props.modelValue,
  clean(props.defaultValue ?? ''),
  (value) => {
    emit('update:modelValue', value);
    emit('change', value);
    if (value.length === count.value) emit('complete', value);
  },
);
function focus(at: number) {
  root.value?.querySelectorAll('input')[Math.max(0, Math.min(at, count.value - 1))]?.focus();
}
function fill(at: number, raw: string) {
  if (props.disabled) return;
  const digits = raw.replace(/\D/g, '');
  const chars = clean(current.value).split('');
  if (digits) {
    Array.from(digits.slice(0, count.value - at)).forEach((d, i) => (chars[at + i] = d));
    current.value = chars.join('');
    focus(at + digits.length);
  }
  nextTick(() =>
    root.value?.querySelectorAll('input').forEach((el, i) => (el.value = clean(current.value)[i] ?? '')),
  );
}
function key(e: KeyboardEvent, index: number) {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    focus(index + (e.key === 'ArrowLeft' ? -1 : 1));
    return;
  }
  if (e.key !== 'Backspace' && e.key !== 'Delete') return;
  e.preventDefault();
  const chars = clean(current.value).split('');
  const target = e.key === 'Backspace' && !chars[index] ? index - 1 : index;
  if (target >= 0) {
    chars.splice(target, 1);
    current.value = chars.join('');
    focus(target);
  }
}
function paste(e: ClipboardEvent) {
  const els = Array.from(root.value?.querySelectorAll('input') ?? []);
  fill(
    Math.max(0, els.indexOf(document.activeElement as HTMLInputElement)),
    e.clipboardData?.getData('text') ?? '',
  );
}
onMounted(() => {
  if (props.autoFocus) focus(0);
});
</script>

<template>
  <div ref="root" class="at-input-otp" role="group" :aria-label="label" @paste.prevent="paste">
    <input
      v-for="i in count"
      :key="i"
      type="text"
      class="at-input-otp__cell"
      inputmode="numeric"
      pattern="[0-9]*"
      :autocomplete="i === 1 ? 'one-time-code' : 'off'"
      :aria-label="t('inputOTP.digit', { label, index: i })"
      :value="clean(current)[i - 1] ?? ''"
      :disabled="disabled"
      @input="fill(i - 1, ($event.target as HTMLInputElement).value)"
      @keydown="key($event, i - 1)"
    />
  </div>
</template>
