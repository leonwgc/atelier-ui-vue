<script setup lang="ts" generic="T">
import './styles/theme.css';
import './styles/stagger.css';
import { ref, watchEffect } from 'vue';
const props = withDefaults(
  defineProps<{
    staggerDelay?: number;
    duration?: number;
    itemClassName?: string;
    items?: readonly T[];
    getItemKey?: (item: T, index: number) => PropertyKey;
  }>(),
  { staggerDelay: 70, duration: 420 },
);
const host = ref<HTMLElement | null>(null);
watchEffect((onCleanup) => {
  const element = host.value;
  if (!element || props.items) return;
  const delay = props.staggerDelay;
  const duration = props.duration;
  const classes = ['at-stagger__item', ...(props.itemClassName ?? '').split(/\s+/).filter(Boolean)];
  const decorated = new Set<HTMLElement | SVGElement>();
  function removeEffect(child: HTMLElement | SVGElement) {
    child.classList.remove(...classes);
    child.style.removeProperty('--at-stagger-duration');
    child.style.removeProperty('--at-stagger-delay');
  }
  function sync() {
    for (const child of decorated) {
      if (child.parentElement !== element) {
        removeEffect(child);
        decorated.delete(child);
      }
    }
    Array.from(element!.children).forEach((child, index) => {
      if (!(child instanceof HTMLElement || child instanceof SVGElement)) return;
      child.classList.add(...classes);
      child.style.setProperty('--at-stagger-delay', Math.max(0, index * delay) + 'ms');
      child.style.setProperty('--at-stagger-duration', Math.max(0, duration) + 'ms');
      decorated.add(child);
    });
  }
  sync();
  const observer = new MutationObserver(sync);
  observer.observe(element, { childList: true });
  onCleanup(() => {
    observer.disconnect();
    decorated.forEach(removeEffect);
  });
});
</script>

<template>
  <div ref="host" class="at-stagger" :style="items ? undefined : { display: 'grid', justifyItems: 'start' }">
    <template v-if="items">
      <div
        v-for="(item, index) in items"
        :key="getItemKey?.(item, index) ?? index"
        class="at-stagger__item"
        :class="itemClassName"
        :style="{
          '--at-stagger-delay': Math.max(0, index * staggerDelay) + 'ms',
          '--at-stagger-duration': Math.max(0, duration) + 'ms',
        }"
      >
        <slot name="item" :item="item" :index="index">{{ item }}</slot>
      </div>
    </template>
    <slot v-else />
  </div>
</template>
