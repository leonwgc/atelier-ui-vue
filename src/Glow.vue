<script setup lang="ts">
import './styles/theme.css';
import './styles/glow.css';
import { computed } from 'vue';
const props = withDefaults(
  defineProps<{
    duration?: number;
    color?: string;
  }>(),
  { duration: 1800, color: '#8b7dff' },
);
const animationStyle = computed(() => {
  return {
    '--at-glow-duration': `${Math.max(0, props.duration)}ms`,
    '--at-glow-color': props.color,
  };
});
</script>

<template>
  <div class="at-glow" :style="animationStyle"><slot /></div>
</template>
