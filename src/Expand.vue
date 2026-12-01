<script setup lang="ts">
import './styles/theme.css';
import './styles/expand.css';

const props = withDefaults(
  defineProps<{
    open: boolean;
    duration?: number;
  }>(),
  { duration: 300 },
);
</script>

<template>
  <div
    class="at-expand"
    :data-open="open"
    :aria-hidden="!open"
    :style="{ '--at-expand-duration': Math.max(0, duration) + 'ms' }"
  >
    <div class="at-expand__inner" :inert="!open"><slot /></div>
  </div>
</template>
