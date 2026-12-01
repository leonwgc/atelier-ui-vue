<script setup lang="ts">
import './styles/theme.css';
import './styles/blur-fade.css';
import { computed } from 'vue';
const props = withDefaults(
  defineProps<{
    delay?: number;
    duration?: number;
    blur?: number;
    offsetY?: number;
  }>(),
  { delay: 0, duration: 500, blur: 6, offsetY: 8 },
);
const animationStyle = computed(() => {
  return {
    '--at-blur-fade-delay': `${Math.max(0, props.delay)}ms`,
    '--at-blur-fade-duration': `${Math.max(0, props.duration)}ms`,
    '--at-blur-fade-blur': `${Math.max(0, props.blur)}px`,
    '--at-blur-fade-y': `${props.offsetY}px`,
  };
});
</script>

<template>
  <div class="at-blur-fade" :style="animationStyle"><slot /></div>
</template>
