<script setup lang="ts">
import './styles/theme.css';
import './styles/flip-in.css';
import { computed } from 'vue';
const props = withDefaults(
  defineProps<{
    direction?: 'x' | 'y';
    delay?: number;
    duration?: number;
  }>(),
  { direction: 'y', delay: 0, duration: 600 },
);
const animationStyle = computed(() => {
  return {
    '--at-flip-in-delay': `${Math.max(0, Number.isFinite(props.delay) ? props.delay : 0)}ms`,
    '--at-flip-in-duration': `${Math.max(0, Number.isFinite(props.duration) ? props.duration : 0)}ms`,
  };
});
</script>

<template>
  <div class="at-flip-in" :class="`at-flip-in--${direction}`" :style="animationStyle"><slot /></div>
</template>
