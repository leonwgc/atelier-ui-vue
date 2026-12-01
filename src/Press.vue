<script setup lang="ts">
import './styles/theme.css';
import './styles/press.css';
import { computed } from 'vue';
const props = withDefaults(
  defineProps<{
    duration?: number;
  }>(),
  { duration: 500 },
);
const animationStyle = computed(() => {
  return {
    '--at-press-duration': `${Math.max(0, props.duration)}ms`,
  };
});
</script>

<template>
  <div class="at-press" :style="animationStyle"><slot /></div>
</template>
