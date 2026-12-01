<script setup lang="ts">
import './styles/theme.css';
import { ref, computed, watch, nextTick } from 'vue';
import { useLocale } from './locale';
import { useInputModel, useFieldId, nextEnabled, type PopupFieldProps } from './internal/input-state';
import InputPicker from './internal/InputPicker.vue';
import InputGlyph from './internal/InputGlyph.vue';
import { parseTime, formatTime, type TimeParts, type TimeFormat } from './internal/time';
import './styles/time-picker.css';
const p = withDefaults(
  defineProps<
    PopupFieldProps & {
      modelValue?: string | null;
      defaultValue?: string | null;
      format?: TimeFormat;
      hourStep?: number;
      minuteStep?: number;
      secondStep?: number;
      disabledHours?: () => number[];
      disabledMinutes?: (h: number) => number[];
      disabledSeconds?: (h: number, m: number) => number[];
      minTime?: string;
      maxTime?: string;
      showNow?: boolean;
      needConfirm?: boolean;
    }
  >(),
  {
    format: 'HH:mm',
    hourStep: 1,
    minuteStep: 1,
    secondStep: 1,
    allowClear: true,
    showNow: true,
    open: undefined,
  },
);
const emit = defineEmits<{
  'update:modelValue': [value: string | null];
  change: [value: string | null, parts: TimeParts | null];
  'update:open': [open: boolean];
}>();
const { t } = useLocale();
const picker = ref<InstanceType<typeof InputPicker> | null>(null);
const id = useFieldId('time-picker', () => p.id);
const open = useInputModel(
  () => p.open,
  !!p.defaultOpen,
  (next) => emit('update:open', next),
);
const visible = computed(() => open.value && !p.disabled);
defineExpose({ focus: () => picker.value?.focus() });
const current = useInputModel(
  () => p.modelValue,
  p.defaultValue ?? null,
  (next) => {
    emit('update:modelValue', next);
    emit('change', next, parseTime(next));
  },
);
const parts = computed(() => parseTime(current.value)),
  draft = ref<TimeParts>(parts.value ?? { hour: 0, minute: 0, second: 0 });
const list = ref<HTMLDivElement | null>(null);
watch(
  visible,
  async (show) => {
    if (!show) return;
    draft.value = parts.value ?? { hour: 0, minute: 0, second: 0 };
    await nextTick();
    list.value?.querySelectorAll('ul').forEach((col) => {
      const selected = col.querySelector<HTMLElement>('[aria-selected=true]');
      if (selected) col.scrollTop = selected.offsetTop - col.clientHeight / 2 + selected.offsetHeight / 2;
    });
  },
  { immediate: true },
);
const bounds = computed(() => ({ min: parseTime(p.minTime), max: parseTime(p.maxTime) }));
const seconds = (n: TimeParts) => n.hour * 3600 + n.minute * 60 + n.second;
function blocked(key: keyof TimeParts, n: TimeParts) {
  const { min, max } = bounds.value;
  if (key === 'hour')
    return !!(
      p.disabledHours?.().includes(n.hour) ||
      (min && n.hour < min.hour) ||
      (max && n.hour > max.hour)
    );
  if (key === 'minute')
    return !!(
      p.disabledMinutes?.(n.hour).includes(n.minute) ||
      (min && seconds({ ...n, second: 59 }) < seconds(min)) ||
      (max && seconds({ ...n, second: 0 }) > seconds(max))
    );
  return !!(
    p.disabledSeconds?.(n.hour, n.minute).includes(n.second) ||
    (min && seconds(n) < seconds(min)) ||
    (max && seconds(n) > seconds(max))
  );
}
function commit(n: TimeParts, close = false) {
  draft.value = n;
  if ((p.needConfirm && !close) || blocked('hour', n) || blocked('minute', n) || blocked('second', n)) return;
  current.value = formatTime(n, p.format);
  if (close) {
    open.value = false;
    picker.value?.focus();
  }
}
function now() {
  const d = new Date();
  commit(
    { hour: d.getHours(), minute: d.getMinutes(), second: p.format === 'HH:mm:ss' ? d.getSeconds() : 0 },
    true,
  );
}
function key(e: KeyboardEvent) {
  if (p.disabled || e.defaultPrevented) return;
  if (['Enter', ' ', 'ArrowDown'].includes(e.key)) {
    e.preventDefault();
    if (!open.value) open.value = true;
    else if (e.key === 'Enter') commit(draft.value, true);
  } else if (e.key === 'Escape') {
    e.preventDefault();
    open.value = false;
  } else if (e.key === 'Backspace' && p.allowClear && current.value) current.value = null;
}
function range(max: number, step: number) {
  return Array.from({ length: Math.ceil(max / Math.max(1, step)) }, (_, i) => i * Math.max(1, step));
}
const columns = computed(() => {
  const keys: Array<keyof TimeParts> = ['hour', 'minute'];
  if (p.format === 'HH:mm:ss') keys.push('second');
  return keys.map((key) => ({
    key,
    label: t(`time.${key}`),
    values: range(
      key === 'hour' ? 24 : 60,
      key === 'hour' ? p.hourStep : key === 'minute' ? p.minuteStep : p.secondStep,
    ),
  }));
});
function columnKey(e: KeyboardEvent, col: (typeof columns.value)[number]) {
  if (e.key === 'Enter') {
    e.preventDefault();
    commit(draft.value, true);
    return;
  }
  const enabled = col.values.filter((v) => !blocked(col.key, { ...draft.value, [col.key]: v })),
    at = enabled.indexOf(draft.value[col.key]);
  const i = {
    ArrowDown: Math.min(at + 1, enabled.length - 1),
    ArrowUp: Math.max(at - 1, 0),
    Home: 0,
    End: enabled.length - 1,
  }[e.key];
  if (i != null && enabled[i] != null) {
    e.preventDefault();
    commit({ ...draft.value, [col.key]: enabled[i] });
  }
}
</script>

<template>
  <InputPicker
    ref="picker"
    :id="id"
    kind="time-picker"
    :label="label"
    :hint="hint"
    :error="error"
    :size="size"
    :status="status"
    :disabled="disabled"
    :open="open"
    :allow-clear="allowClear"
    :placement="placement"
    :popup-class-name="popupClassName"
    :popup-style="popupStyle"
    @update:open="open = $event"
    @keydown="key"
    :has-value="!!current"
    has-popup="dialog"
    popup-role="dialog"
    :popup-label="label ?? placeholder ?? t('time.placeholder')"
    @clear="current = null"
  >
    <template #suffix><InputGlyph name="clock" /></template>
    <span :class="['at-selector__value', !current && 'at-selector__placeholder']">{{
      parts ? formatTime(parts, format) : (placeholder ?? t('time.placeholder'))
    }}</span>
    <template #popup
      ><div ref="list" class="at-time-picker__columns">
        <ul
          v-for="col in columns"
          :key="col.key"
          class="at-time-picker__column"
          role="listbox"
          :aria-label="col.label"
          tabindex="0"
          @keydown="columnKey($event, col)"
        >
          <li
            v-for="v in col.values"
            :key="v"
            role="option"
            :aria-selected="draft[col.key] === v"
            :aria-disabled="blocked(col.key, { ...draft, [col.key]: v }) || undefined"
            :class="[
              'at-time-picker__cell',
              {
                'at-time-picker__cell--selected': draft[col.key] === v,
                'at-time-picker__cell--disabled': blocked(col.key, { ...draft, [col.key]: v }),
              },
            ]"
            @click="!blocked(col.key, { ...draft, [col.key]: v }) && commit({ ...draft, [col.key]: v })"
            >{{ String(v).padStart(2, '0') }}</li
          >
        </ul></div
      >
      <div class="at-popup__footer at-time-picker__footer"
        ><button v-if="showNow" type="button" class="at-time-picker__link" @click="now">{{
          t('time.now')
        }}</button
        ><span v-else /><button type="button" class="at-time-picker__ok" @click="commit(draft, true)">{{
          t('common.ok')
        }}</button></div
      >
    </template>
  </InputPicker>
</template>
