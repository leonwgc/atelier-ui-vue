<script setup lang="ts">
import './styles/theme.css';
import './styles/hover-lift.css';
import { computed } from 'vue';
const props = withDefaults(
  defineProps<{
    duration?: number;
    lift?: number;
  }>(),
  { duration: 500, lift: 6 },
);
const animationStyle = computed(() => {
  return {
    '--at-hover-lift-duration': `${Math.max(0, props.duration)}ms`,
    '--at-hover-lift-distance': `${Math.max(0, props.lift)}px`,
  };
});
</script>

<template>
  <div class="at-hover-lift" :style="animationStyle"><slot /></div>
</template>
