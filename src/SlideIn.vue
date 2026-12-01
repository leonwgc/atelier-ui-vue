<script setup lang="ts">
import './styles/theme.css';
import './styles/slide-in.css';
import { computed } from 'vue';
const props = withDefaults(
  defineProps<{
    direction?: 'left' | 'right' | 'up' | 'down';
    distance?: number;
    delay?: number;
    duration?: number;
  }>(),
  { direction: 'up', distance: 16, delay: 0, duration: 500 },
);
const animationStyle = computed(() => {
  const offset = Math.max(0, props.distance);
  return {
    '--at-slide-in-x': `${props.direction === 'left' ? -offset : props.direction === 'right' ? offset : 0}px`,
    '--at-slide-in-y': `${props.direction === 'up' ? offset : props.direction === 'down' ? -offset : 0}px`,
    '--at-slide-in-delay': `${Math.max(0, props.delay)}ms`,
    '--at-slide-in-duration': `${Math.max(0, props.duration)}ms`,
  };
});
</script>

<template>
  <div class="at-slide-in" :style="animationStyle"><slot /></div>
</template>
