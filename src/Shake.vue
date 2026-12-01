<script setup lang="ts">
import './styles/theme.css';
import './styles/shake.css';
import { computed } from 'vue';
const props = withDefaults(
  defineProps<{
    active?: boolean;
    duration?: number;
  }>(),
  { active: true, duration: 650 },
);
const animationStyle = computed(() => {
  return {
    '--at-shake-duration': `${Math.max(0, props.duration)}ms`,
  };
});
</script>

<template>
  <div class="at-shake" :class="{ 'at-shake--active': active }" :data-active="active" :style="animationStyle">
    <slot />
  </div>
</template>
