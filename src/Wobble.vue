<script setup lang="ts">
import './styles/theme.css';
import './styles/wobble.css';
import { computed } from 'vue';
const props = withDefaults(
  defineProps<{
    active?: boolean;
    duration?: number;
  }>(),
  { active: true, duration: 900 },
);
const animationStyle = computed(() => {
  return {
    '--at-wobble-duration': `${Math.max(0, props.duration)}ms`,
  };
});
</script>

<template>
  <div
    class="at-wobble"
    :class="{ 'at-wobble--active': active }"
    :data-active="active"
    :style="animationStyle"
  >
    <slot />
  </div>
</template>
