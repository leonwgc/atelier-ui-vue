<script setup lang="ts">
import './styles/theme.css';
import './styles/shimmer.css';
import { computed } from 'vue';
const props = withDefaults(
  defineProps<{
    duration?: number;
    highlight?: string;
  }>(),
  { duration: 1800, highlight: 'rgb(255 255 255 / 62%)' },
);
const animationStyle = computed(() => {
  return {
    '--at-shimmer-duration': `${Math.max(0, props.duration)}ms`,
    '--at-shimmer-highlight': props.highlight,
  };
});
</script>

<template>
  <div class="at-shimmer" :style="animationStyle"><slot /></div>
</template>
