<script setup lang="ts">
import './styles/theme.css';
import { ref, computed, watchEffect, onBeforeUnmount } from 'vue';
import InputField from './internal/InputField.vue';
import InputStep from './internal/InputStep.vue';
import {
  useInputModel,
  useFieldId,
  fieldAttrs,
  type FieldProps,
  type FieldSize,
} from './internal/input-state';
import './styles/input.css';
import './styles/input-number.css';
defineOptions({ inheritAttrs: false });
const p = withDefaults(
  defineProps<
    FieldProps & {
      modelValue?: number | null;
      defaultValue?: number | null;
      min?: number;
      max?: number;
      step?: number;
      precision?: number;
      size?: FieldSize;
      status?: 'error' | 'warning';
      prefix?: string;
      suffix?: string;
      controls?: boolean | 'stacked' | 'inline';
      keyboard?: boolean;
      formatter?: (v: number) => string;
      parser?: (s: string) => number | null;
      readonly?: boolean;
    }
  >(),
  { min: -Infinity, max: Infinity, step: 1, size: 'md', controls: 'stacked', keyboard: true },
);
const emit = defineEmits<{ 'update:modelValue': [value: number | null]; change: [value: number | null] }>();
const current = useInputModel(
  () => p.modelValue,
  p.defaultValue ?? null,
  (n) => {
    emit('update:modelValue', n);
    emit('change', n);
  },
);
const id = useFieldId('input-number', () => p.id);
const decimals = computed(() =>
  Math.max(0, Math.min(100, p.precision ?? (String(p.step).split('.')[1]?.length || 0))),
);
const format = (v: number | null) =>
  v == null ? '' : p.formatter ? p.formatter(v) : v.toFixed(decimals.value);
const input = ref<HTMLInputElement | null>(null),
  focused = ref(false),
  text = ref(format(current.value));
watchEffect(() => {
  if (!focused.value) text.value = format(current.value);
});
function update(n: number | null) {
  const next =
    n == null || !Number.isFinite(n)
      ? null
      : Number(Math.min(p.max, Math.max(p.min, n)).toFixed(decimals.value));
  current.value = next;
  text.value = format(current.value);
}
function commit() {
  if (p.readonly || p.disabled) return;
  const raw = text.value.replace(/[^\d.-]/g, '');
  update(p.parser ? p.parser(text.value) : raw && raw !== '-' && raw !== '.' ? Number(raw) : null);
}
const can = (direction: number) =>
  !p.disabled &&
  !p.readonly &&
  (current.value == null || (direction > 0 ? current.value < p.max : current.value > p.min));
function bump(dir: number) {
  if (can(dir)) update((current.value ?? (Number.isFinite(p.min) && p.min > 0 ? p.min : 0)) + p.step * dir);
}
let timer: ReturnType<typeof setTimeout> | undefined;
function stop() {
  clearTimeout(timer);
}
function hold(dir: number) {
  stop();
  bump(dir);
  const repeat = (delay: number) => {
    timer = setTimeout(() => {
      if (can(dir)) {
        bump(dir);
        repeat(Math.max(40, delay * 0.85));
      }
    }, delay);
  };
  repeat(400);
}
onBeforeUnmount(stop);
function key(e: KeyboardEvent) {
  if (!p.keyboard || e.defaultPrevented) return;
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    e.preventDefault();
    bump(e.key === 'ArrowUp' ? 1 : -1);
  } else if (e.key === 'Enter') commit();
}
defineExpose({ input, focus: () => input.value?.focus(), blur: () => input.value?.blur() });
</script>

<template>
  <InputField :id="id" :label="label" :hint="hint" :error="error" :class="$attrs.class">
    <div
      :class="[
        'at-input-wrap',
        'at-input-wrap--' + size,
        'at-input-number',
        controls && 'at-input-number--' + (controls === true ? 'stacked' : controls),
        {
          'at-input-wrap--error': status === 'error' || error,
          'at-input-wrap--warning': status === 'warning',
          'at-input-wrap--disabled': disabled,
        },
      ]"
    >
      <InputStep
        v-if="controls === 'inline'"
        inline
        :direction="-1"
        :disabled="!can(-1)"
        @start="hold"
        @stop="stop"
      />
      <span v-if="prefix || $slots.prefix" class="at-input-wrap__adornment"
        ><slot name="prefix">{{ prefix }}</slot></span
      >
      <input
        ref="input"
        v-model="text"
        v-bind="fieldAttrs($attrs)"
        :id="id"
        class="at-input at-input-number__input"
        type="text"
        :inputmode="decimals ? 'decimal' : 'numeric'"
        role="spinbutton"
        :aria-valuenow="current ?? undefined"
        :aria-valuemin="Number.isFinite(min) ? min : undefined"
        :aria-valuemax="Number.isFinite(max) ? max : undefined"
        :aria-invalid="!!error || status === 'error' || undefined"
        autocomplete="off"
        :disabled="disabled"
        :readonly="readonly"
        @focus="focused = true"
        @blur="
          focused = false;
          commit();
        "
        @keydown="key"
      />
      <span v-if="suffix || $slots.suffix" class="at-input-wrap__adornment"
        ><slot name="suffix">{{ suffix }}</slot></span
      >
      <InputStep
        v-if="controls === 'inline'"
        inline
        :direction="1"
        :disabled="!can(1)"
        @start="hold"
        @stop="stop"
      />
      <span v-else-if="controls" class="at-input-number__handlers"
        ><InputStep :direction="1" :disabled="!can(1)" @start="hold" @stop="stop" /><InputStep
          :direction="-1"
          :disabled="!can(-1)"
          @start="hold"
          @stop="stop"
      /></span>
    </div>
  </InputField>
</template>
