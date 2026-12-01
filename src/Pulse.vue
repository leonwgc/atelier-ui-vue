<script setup lang="ts">
import './styles/theme.css';
import './styles/pulse.css';
import { computed } from 'vue';
const props = withDefaults(
  defineProps<{
    duration?: number;
  }>(),
  { duration: 1400 },
);
const animationStyle = computed(() => {
  return {
    '--at-pulse-duration': `${Math.max(0, props.duration)}ms`,
  };
});
</script>

<template>
  <div class="at-pulse" :style="animationStyle"><slot /></div>
</template>
