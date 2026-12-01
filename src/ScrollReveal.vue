<script setup lang="ts">
import './styles/theme.css';
import './styles/scroll-reveal.css';
import { computed, ref, watchEffect } from 'vue';
const props = withDefaults(
  defineProps<{
    direction?: 'left' | 'right' | 'up' | 'down';
    distance?: number;
    delay?: number;
    duration?: number;
    threshold?: number;
    rootMargin?: string;
    once?: boolean;
  }>(),
  { direction: 'up', distance: 16, delay: 0, duration: 600, threshold: 0.1, rootMargin: '0px', once: true },
);
const host = ref<HTMLElement | null>(null);
const visible = ref(false);
const offset = computed(() => Math.max(0, props.distance));
watchEffect((clean) => {
  const node = host.value;
  if (!node) return;
  if (typeof IntersectionObserver === 'undefined') {
    visible.value = true;
    return;
  }
  const once = props.once;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting || !once) visible.value = entry.isIntersecting;
      if (entry.isIntersecting && once) observer.unobserve(node);
    },
    { threshold: props.threshold, rootMargin: props.rootMargin },
  );
  observer.observe(node);
  clean(() => observer.disconnect());
});
</script>

<template>
  <div
    ref="host"
    class="at-scroll-reveal"
    :data-visible="visible"
    :style="{
      '--at-scroll-reveal-x': (direction === 'left' ? -offset : direction === 'right' ? offset : 0) + 'px',
      '--at-scroll-reveal-y': (direction === 'up' ? offset : direction === 'down' ? -offset : 0) + 'px',
      '--at-scroll-reveal-delay': Math.max(0, delay) + 'ms',
      '--at-scroll-reveal-duration': Math.max(0, duration) + 'ms',
    }"
  >
    <slot />
  </div>
</template>
