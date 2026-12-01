<script lang="ts">
export type CalendarMode = 'month' | 'year';
export interface CalendarCellInfo {
  type: 'date' | 'month';
  today: boolean;
  selected: boolean;
  outside: boolean;
  disabled: boolean;
}

export interface CalendarProps {
  modelValue?: Date;
  defaultValue?: Date;
  /** Dates marked as selected in a multi-select grid. Use onSelect to update the collection. */
  selectedDates?: Date[];
  mode?: CalendarMode;
  defaultMode?: CalendarMode;
  /** Large cells with room for extra content; `false` renders a compact card. */
  fullscreen?: boolean;
  disabledDate?: (date: Date) => boolean;
  validRange?: [Date, Date];
  /** 0 = Sunday, 1 = Monday. */
  firstDayOfWeek?: 0 | 1;
  weekdayLabels?: string[];
  showToday?: boolean;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/calendar.css';
import { computed, ref, watch, nextTick } from 'vue';
import { dataId, useDataState } from './internal/data-state';
import DataChevron from './internal/DataChevron.vue';
import { Segmented } from './entries/segmented';
import { useLocale } from './locale';
const props = withDefaults(defineProps<CalendarProps>(), {
  defaultMode: 'month',
  fullscreen: true,
  firstDayOfWeek: 1,
  showToday: true,
});
type Source = 'date' | 'month' | 'keyboard' | 'today';
const emit = defineEmits<{
  'update:modelValue': [Date];
  change: [Date];
  select: [Date, { source: Source }];
  'update:mode': [CalendarMode];
  panelChange: [Date, CalendarMode];
}>();
const locale = useLocale(),
  id = dataId('calendar');
const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const isSameMonth = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const addMonths = (date: Date, amount: number) =>
  new Date(
    date.getFullYear(),
    date.getMonth() + amount,
    Math.min(date.getDate(), new Date(date.getFullYear(), date.getMonth() + amount + 1, 0).getDate()),
  );
const addDays = (date: Date, amount: number) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);

const today = startOfDay(new Date());
const selected = useDataState(
  () => props.modelValue,
  props.defaultValue ?? today,
  (d) => {
    emit('update:modelValue', d);
    emit('change', d);
  },
);
const mode = useDataState(
  () => props.mode,
  props.defaultMode,
  (m) => emit('update:mode', m),
);
const firstOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1);
const viewing = ref(firstOfMonth(selected.value)),
  focused = ref(selected.value),
  grid = ref<HTMLElement>();
watch(selected, (date) => {
  if (!isSameMonth(viewing.value, date)) viewing.value = firstOfMonth(date);
  focused.value = date;
});
function focusGrid() {
  nextTick(() => grid.value?.querySelector<HTMLElement>('[tabindex="0"]')?.focus());
}
const format = (date: Date, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale.formatLocale, opts).format(date);
const weekdays = computed(() =>
  Array.from({ length: 7 }, (_, i) => {
    const day = (i + props.firstDayOfWeek) % 7;
    return (
      props.weekdayLabels?.[day] ??
      format(new Date(2024, 0, 7 + day), {
        weekday: locale.formatLocale.startsWith('zh') ? 'narrow' : 'short',
      })
    );
  }),
);
function disabled(date: Date) {
  return (
    !!(
      props.validRange &&
      (startOfDay(date) < startOfDay(props.validRange[0]) ||
        startOfDay(date) > startOfDay(props.validRange[1]))
    ) || !!props.disabledDate?.(date)
  );
}
function changePanel(date: Date, next: CalendarMode = mode.value) {
  viewing.value = firstOfMonth(date);
  if (next !== mode.value) mode.value = next;
  emit('panelChange', date, next);
}
function select(date: Date, source: Source) {
  if (disabled(date)) return;
  selected.value = date;
  focused.value = date;
  emit('select', date, { source });
  if (!isSameMonth(date, viewing.value)) changePanel(date);
}
function chooseMonth(date: Date, info: CalendarCellInfo) {
  if (info.disabled) return;
  focused.value = date;
  changePanel(date, 'month');
  emit('select', date, { source: 'month' });
}
const weeks = computed(() => {
  const start = addDays(viewing.value, -((viewing.value.getDay() - props.firstDayOfWeek + 7) % 7));
  return Array.from({ length: 6 }, (_, week) =>
    Array.from({ length: 7 }, (_, d) => {
      const date = addDays(start, week * 7 + d);
      const info: CalendarCellInfo = {
        type: 'date',
        outside: !isSameMonth(date, viewing.value),
        today: isSameDay(date, today),
        selected: props.selectedDates
          ? props.selectedDates.some((v) => isSameDay(v, date))
          : isSameDay(date, selected.value),
        disabled: disabled(date),
      };
      return { date, info };
    }),
  );
});
const months = computed(() =>
  Array.from({ length: 12 }, (_, i) => {
    const date = new Date(viewing.value.getFullYear(), i, 1),
      range = props.validRange;
    const info: CalendarCellInfo = {
      type: 'month',
      today: isSameMonth(date, today),
      selected: isSameMonth(date, selected.value),
      outside: false,
      disabled:
        !!range &&
        (new Date(date.getFullYear(), i + 1, 0) < startOfDay(range[0]) || date > startOfDay(range[1])),
    };
    return { date, info };
  }),
);
const cellClasses = (info: CalendarCellInfo) => ({
  'at-calendar__cell--selected': info.selected,
  'at-calendar__cell--today': info.today,
  'at-calendar__cell--outside': info.outside,
  'at-calendar__cell--disabled': info.disabled,
});
function keyboard(event: KeyboardEvent) {
  let next: Date | null = null;
  if (mode.value === 'month') {
    switch (event.key) {
      case 'ArrowLeft':
        next = addDays(focused.value, -1);
        break;
      case 'ArrowRight':
        next = addDays(focused.value, 1);
        break;
      case 'ArrowUp':
        next = addDays(focused.value, -7);
        break;
      case 'ArrowDown':
        next = addDays(focused.value, 7);
        break;
      case 'Home':
        next = addDays(focused.value, -((focused.value.getDay() - props.firstDayOfWeek + 7) % 7));
        break;
      case 'End':
        next = addDays(focused.value, 6 - ((focused.value.getDay() - props.firstDayOfWeek + 7) % 7));
        break;
      case 'PageUp':
        next = addMonths(focused.value, event.shiftKey ? -12 : -1);
        break;
      case 'PageDown':
        next = addMonths(focused.value, event.shiftKey ? 12 : 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        select(focused.value, 'keyboard');
        return;
    }
  } else {
    switch (event.key) {
      case 'ArrowLeft':
        next = addMonths(focused.value, -1);
        break;
      case 'ArrowRight':
        next = addMonths(focused.value, 1);
        break;
      case 'ArrowUp':
        next = addMonths(focused.value, -3);
        break;
      case 'ArrowDown':
        next = addMonths(focused.value, 3);
        break;
      case 'PageUp':
        next = addMonths(focused.value, -12);
        break;
      case 'PageDown':
        next = addMonths(focused.value, 12);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        changePanel(focused.value, 'month');
        focusGrid();
        return;
    }
  }
  if (!next) return;
  event.preventDefault();
  focused.value = next;
  focusGrid();
  if (
    mode.value === 'month'
      ? !isSameMonth(next, viewing.value)
      : next.getFullYear() !== viewing.value.getFullYear()
  )
    changePanel(next);
}
</script>

<template>
  <div
    class="at-calendar"
    :class="[fullscreen ? 'at-calendar--fullscreen' : 'at-calendar--card', 'at-calendar--' + mode]"
  >
    <slot
      name="header"
      :value="viewing"
      :mode="mode"
      :on-change="changePanel"
      :on-mode-change="(m: CalendarMode) => changePanel(viewing, m)"
    >
      <header class="at-calendar__header">
        <div class="at-calendar__nav">
          <button
            type="button"
            class="at-calendar__nav-button"
            :aria-label="locale.t('calendar.previousYear')"
            @click="changePanel(addMonths(viewing, -12))"
          >
            <DataChevron direction="left" /><DataChevron direction="left" class="at-calendar__nav-double" />
          </button>
          <button
            v-if="mode === 'month'"
            type="button"
            class="at-calendar__nav-button"
            :aria-label="locale.t('calendar.previousMonth')"
            @click="changePanel(addMonths(viewing, -1))"
          >
            <DataChevron direction="left" />
          </button>
          <strong :id="id + '-label'" class="at-calendar__label" aria-live="polite">{{
            locale.t(mode === 'month' ? 'calendar.monthTitle' : 'calendar.yearTitle', {
              year: viewing.getFullYear(),
              month: locale.formatLocale.startsWith('zh')
                ? viewing.getMonth() + 1
                : format(viewing, { month: 'long' }),
            })
          }}</strong>
          <button
            v-if="mode === 'month'"
            type="button"
            class="at-calendar__nav-button"
            :aria-label="locale.t('calendar.nextMonth')"
            @click="changePanel(addMonths(viewing, 1))"
          >
            <DataChevron direction="right" />
          </button>
          <button
            type="button"
            class="at-calendar__nav-button"
            :aria-label="locale.t('calendar.nextYear')"
            @click="changePanel(addMonths(viewing, 12))"
          >
            <DataChevron direction="right" /><DataChevron direction="right" class="at-calendar__nav-double" />
          </button>
        </div>
        <div class="at-calendar__actions">
          <button
            v-if="showToday"
            type="button"
            class="at-calendar__today"
            @click="
              select(today, 'today');
              changePanel(today, 'month');
            "
          >
            {{ locale.t('calendar.today') }}
          </button>
          <Segmented
            size="sm"
            :label="locale.t('calendar.view')"
            :model-value="mode"
            :options="[
              { value: 'month', label: locale.t('calendar.month') },
              { value: 'year', label: locale.t('calendar.year') },
            ]"
            @change="(v: unknown) => (v === 'month' || v === 'year') && changePanel(viewing, v)"
          />
        </div>
      </header>
    </slot>
    <div
      v-if="mode === 'month'"
      ref="grid"
      class="at-calendar__grid"
      role="grid"
      :aria-multiselectable="selectedDates ? true : undefined"
      :aria-labelledby="id + '-label'"
      @keydown="keyboard"
    >
      <div class="at-calendar__weekdays" role="row">
        <span v-for="(weekday, i) in weekdays" :key="i" role="columnheader" class="at-calendar__weekday">{{
          weekday
        }}</span>
      </div>
      <div v-for="(week, i) in weeks" :key="i" class="at-calendar__week" role="row">
        <div
          v-for="{ date, info } in week"
          :key="+date"
          role="gridcell"
          :tabindex="isSameDay(date, focused) ? 0 : -1"
          :aria-selected="info.selected"
          :aria-disabled="info.disabled || undefined"
          :aria-current="info.today ? 'date' : undefined"
          :aria-label="format(date, { year: 'numeric', month: 'long', day: 'numeric' })"
          class="at-calendar__cell"
          :class="cellClasses(info)"
          @click="select(date, 'date')"
          @focus="focused = date"
        >
          <span class="at-calendar__date">{{ date.getDate() }}</span>
          <div v-if="(fullscreen || selectedDates) && $slots.cell" class="at-calendar__content">
            <slot name="cell" :date="date" :info="info" />
          </div>
          <span v-if="!fullscreen && !selectedDates && $slots.cell" class="at-calendar__dot-hint" aria-hidden="true">
            <span hidden><slot name="cell" :date="date" :info="info" /></span>
          </span>
        </div>
      </div>
    </div>
    <div v-else ref="grid" class="at-calendar__months" role="grid" @keydown="keyboard">
      <div
        v-for="{ date, info } in months"
        :key="+date"
        role="gridcell"
        :tabindex="isSameMonth(date, focused) ? 0 : -1"
        :aria-selected="info.selected"
        :aria-disabled="info.disabled || undefined"
        :aria-label="format(date, { year: 'numeric', month: 'long' })"
        class="at-calendar__cell at-calendar__cell--month"
        :class="cellClasses(info)"
        @click="chooseMonth(date, info)"
        @focus="focused = date"
      >
        <span class="at-calendar__date">{{ format(date, { month: 'long' }) }}</span>
        <div v-if="(fullscreen || selectedDates) && $slots.cell" class="at-calendar__content">
          <slot name="cell" :date="date" :info="info" />
        </div>
      </div>
    </div>
  </div>
</template>
