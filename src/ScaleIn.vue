<script setup lang="ts">
import './styles/theme.css';
import './styles/scale-in.css';
import { computed } from 'vue';
const props = withDefaults(
  defineProps<{
    startScale?: number;
    delay?: number;
    duration?: number;
  }>(),
  { startScale: 0.88, delay: 0, duration: 450 },
);
const animationStyle = computed(() => {
  return {
    '--at-scale-in-start': String(Math.max(0, props.startScale)),
    '--at-scale-in-delay': `${Math.max(0, props.delay)}ms`,
    '--at-scale-in-duration': `${Math.max(0, props.duration)}ms`,
  };
});
</script>

<template>
  <div class="at-scale-in" :style="animationStyle"><slot /></div>
</template>
