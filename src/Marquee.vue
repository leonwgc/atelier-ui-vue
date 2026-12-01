<script setup lang="ts">
import './styles/theme.css';
import './styles/marquee.css';

const props = withDefaults(
  defineProps<{
    duration?: number;
    direction?: 'left' | 'right';
    pauseOnHover?: boolean;
    gradient?: boolean;
  }>(),
  { duration: 28, direction: 'left', pauseOnHover: true },
);
</script>

<template>
  <div
    class="at-marquee"
    :class="[
      `at-marquee--${direction}`,
      { 'at-marquee--pause-on-hover': pauseOnHover, 'at-marquee--gradient': gradient },
    ]"
    :style="{ '--at-marquee-duration': Math.max(0.5, duration) + 's' }"
    aria-roledescription="marquee"
  >
    <div class="at-marquee__track">
      <div class="at-marquee__group"><slot /></div>
      <div class="at-marquee__group" aria-hidden="true" inert><slot /></div>
    </div>
  </div>
</template>
