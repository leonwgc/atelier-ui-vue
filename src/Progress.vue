<script setup lang="ts">
import './styles/theme.css';
import './styles/progress.css';
import { computed } from 'vue';
import { useLocale } from './locale';
const props = withDefaults(
  defineProps<{
    percent: number;
    type?: 'line' | 'circle' | 'dashboard';
    status?: 'normal' | 'active' | 'success' | 'exception';
    showInfo?: boolean;
    strokeColor?: string;
    label?: string;
  }>(),
  { type: 'line', showInfo: true },
);
const { t } = useLocale();
const value = computed(() => Math.min(100, Math.max(0, props.percent)));
const state = computed(() => props.status ?? (value.value === 100 ? 'success' : 'normal'));
const sweep = computed(() => (props.type === 'dashboard' ? 75 : 100));
</script>

<template>
  <div
    class="at-progress"
    :class="[`at-progress--${state}`, { 'at-progress--radial': type !== 'line' }]"
    :role="type === 'line' ? undefined : 'progressbar'"
    :aria-label="type === 'line' ? undefined : (label ?? t('progress.label'))"
    :aria-valuemin="type === 'line' ? undefined : 0"
    :aria-valuemax="type === 'line' ? undefined : 100"
    :aria-valuenow="type === 'line' ? undefined : value"
  >
    <div
      v-if="type === 'line'"
      class="at-progress__track"
      role="progressbar"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="value"
      :aria-label="label ?? t('progress.label')"
    >
      <span class="at-progress__bar" :style="{ width: value + '%', backgroundColor: strokeColor }" />
    </div>
    <svg v-else viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <g
        :transform="`rotate(${type === 'dashboard' ? 135 : -90} 50 50)`"
        fill="none"
        stroke-width="6"
        stroke-linecap="round"
      >
        <circle
          class="at-progress__ring-track"
          cx="50"
          cy="50"
          r="46"
          pathLength="100"
          :stroke-dasharray="sweep + ' 100'"
        />
        <circle
          v-if="value > 0"
          class="at-progress__ring"
          cx="50"
          cy="50"
          r="46"
          pathLength="100"
          :stroke="strokeColor"
          :stroke-dasharray="(sweep * value) / 100 + ' 100'"
        />
      </g>
    </svg>
    <span v-if="showInfo" :class="type === 'line' ? 'at-progress__info' : 'at-progress__ring-label'"
      ><slot name="label">{{ label ?? value + '%' }}</slot></span
    >
  </div>
</template>
