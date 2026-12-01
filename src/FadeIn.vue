<script setup lang="ts">
import './styles/theme.css';
import './styles/fade-in.css';
import { computed } from 'vue';
const props = withDefaults(
  defineProps<{
    delay?: number;
    duration?: number;
  }>(),
  { delay: 0, duration: 500 },
);
const animationStyle = computed(() => {
  return {
    '--at-fade-in-delay': `${Math.max(0, props.delay)}ms`,
    '--at-fade-in-duration': `${Math.max(0, props.duration)}ms`,
  };
});
</script>

<template>
  <div class="at-fade-in" :style="animationStyle"><slot /></div>
</template>
