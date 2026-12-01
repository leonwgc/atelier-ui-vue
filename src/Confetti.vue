<script setup lang="ts">
import './styles/theme.css';
import './styles/confetti.css';
import { computed } from 'vue';
const props = withDefaults(
  defineProps<{
    active?: boolean;
    count?: number;
    duration?: number;
    colors?: string[];
  }>(),
  { active: true, count: 24, duration: 1800 },
);
const palette = ['#7c3aed', '#06b6d4', '#f59e0b', '#ec4899', '#22c55e'];
const x = [-42, -31, -20, -9, 2, 13, 24, 35, 44];
const y = [-8, -16, -24, -12, -20, -4, -18];
const rotation = [35, 95, 155, 215, 275, 325];
const count = computed(() =>
  props.active && Number.isFinite(props.count) ? Math.min(100, Math.max(0, Math.floor(props.count))) : 0,
);
function particle(index: number) {
  const colors = props.colors?.length ? props.colors : palette;
  return {
    '--at-confetti-x': x[index % x.length] + 'px',
    '--at-confetti-y': y[index % y.length] + 'px',
    '--at-confetti-rotate': rotation[index % rotation.length] + 'deg',
    '--at-confetti-size': 6 + (index % 4) * 2 + 'px',
    '--at-confetti-duration': (Number.isFinite(props.duration) ? Math.max(0, props.duration) : 0) + 'ms',
    '--at-confetti-delay': (index % 6) * 25 + 'ms',
    '--at-confetti-color': colors[index % colors.length],
  };
}
</script>

<template>
  <span class="at-confetti"
    ><slot /><span
      v-for="n in count"
      :key="n"
      class="at-confetti__particle"
      :style="particle(n - 1)"
      aria-hidden="true"
  /></span>
</template>
