<script setup lang="ts" generic="T">
import './styles/theme.css';
import './styles/animated-list.css';

const props = withDefaults(
  defineProps<{
    items: readonly T[];
    getItemKey?: (item: T, index: number) => PropertyKey;
    staggerDelay?: number;
    duration?: number;
    itemClassName?: string;
  }>(),
  { staggerDelay: 70, duration: 420 },
);
</script>

<template>
  <ul class="at-animated-list">
    <li
      v-for="(item, index) in items"
      :key="getItemKey?.(item, index) ?? index"
      class="at-animated-list__item"
      :class="itemClassName"
      :style="{
        '--at-animated-list-delay': Math.max(0, index * staggerDelay) + 'ms',
        '--at-animated-list-duration': Math.max(0, duration) + 'ms',
      }"
    >
      <slot name="item" :item="item" :index="index">{{ item }}</slot>
    </li>
  </ul>
</template>
