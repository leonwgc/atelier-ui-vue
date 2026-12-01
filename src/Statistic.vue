<script lang="ts">
import type { CSSProperties } from 'vue';
export interface StatisticProps {
  title?: string;
  value: number | string;
  precision?: number;
  groupSeparator?: string;
  decimalSeparator?: string;
  prefix?: string;
  suffix?: string;
  formatter?: (value: number | string) => string | number;
  loading?: boolean;
  valueStyle?: CSSProperties;
  trend?: 'up' | 'down';
  trendLabel?: string;
  size?: 'sm' | 'md' | 'lg';
}
export function formatStatistic(
  value: number | string,
  {
    precision,
    groupSeparator = ',',
    decimalSeparator = '.',
  }: Pick<StatisticProps, 'precision' | 'groupSeparator' | 'decimalSeparator'>,
) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return { integer: String(value), decimal: '' };
  const fixed = precision != null ? Math.abs(value).toFixed(precision) : String(Math.abs(value));
  const [integerPart, decimalPart = ''] = fixed.split('.');
  const grouped = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, groupSeparator);
  return {
    integer: `${value < 0 ? '-' : ''}${grouped}`,
    decimal: decimalPart ? `${decimalSeparator}${decimalPart}` : '',
  };
}

const pad = (value: number, length = 2) => String(value).padStart(length, '0');

export function formatCountdown(remaining: number, format = 'HH:mm:ss') {
  let rest = Math.max(0, remaining);
  const hasDays = /D/.test(format);
  const hasHours = /H/.test(format);
  const hasMinutes = /m/.test(format);
  const days = hasDays ? Math.floor(rest / 86_400_000) : 0;
  rest -= days * 86_400_000;
  const hours = hasHours ? Math.floor(rest / 3_600_000) : 0;
  rest -= hours * 3_600_000;
  const minutes = hasMinutes ? Math.floor(rest / 60_000) : 0;
  rest -= minutes * 60_000;
  const seconds = Math.floor(rest / 1000);
  const millis = rest - seconds * 1000;
  return format
    .replace(/D+/g, (token) => pad(days, token.length))
    .replace(/H+/g, (token) => pad(hours, token.length))
    .replace(/m+/g, (token) => pad(minutes, token.length))
    .replace(/s+/g, (token) => pad(seconds, token.length))
    .replace(/S+/g, (token) => pad(millis, 3).slice(0, token.length));
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/statistic.css';
import { computed } from 'vue';
import { useLocale } from './locale';
const props = withDefaults(defineProps<StatisticProps>(), { size: 'md' });
const locale = useLocale();
const parts = computed(() => new Intl.NumberFormat(locale.formatLocale).formatToParts(1234.5));
const formatted = computed(() =>
  formatStatistic(props.value, {
    precision: props.precision,
    groupSeparator: props.groupSeparator ?? parts.value.find((p) => p.type === 'group')?.value,
    decimalSeparator: props.decimalSeparator ?? parts.value.find((p) => p.type === 'decimal')?.value,
  }),
);
</script>

<template>
  <div class="at-statistic" :class="['at-statistic--' + size, trend && 'at-statistic--' + trend]">
    <div v-if="title || $slots.title" class="at-statistic__title">
      <slot name="title">{{ title }}</slot>
    </div>
    <div
      v-if="loading"
      class="at-statistic__skeleton"
      aria-busy="true"
      :aria-label="locale.t('common.loading')"
    />
    <div v-else class="at-statistic__content" :style="valueStyle">
      <span v-if="prefix != null || $slots.prefix" class="at-statistic__prefix"
        ><slot name="prefix">{{ prefix }}</slot></span
      >
      <span
        v-if="trend"
        class="at-statistic__trend"
        :aria-label="locale.t(trend === 'up' ? 'statistic.up' : 'statistic.down')"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          :style="{ transform: trend === 'down' ? 'rotate(180deg)' : undefined }"
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </span>
      <span class="at-statistic__value"
        ><slot name="value" :value="value"
          ><template v-if="formatter">{{ formatter(value) }}</template
          ><template v-else
            ><span class="at-statistic__int">{{ formatted.integer }}</span
            ><span v-if="formatted.decimal" class="at-statistic__decimal">{{
              formatted.decimal
            }}</span></template
          ></slot
        ></span
      >
      <span v-if="suffix != null || $slots.suffix" class="at-statistic__suffix"
        ><slot name="suffix">{{ suffix }}</slot></span
      >
    </div>
    <div v-if="!loading && (trendLabel || $slots.trendLabel)" class="at-statistic__trend-label">
      <slot name="trendLabel">{{ trendLabel }}</slot>
    </div>
  </div>
</template>
