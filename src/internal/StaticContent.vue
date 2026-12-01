<script setup lang="ts">
import { computed, toRaw } from 'vue';
import type { FeedbackContent } from './overlayTypes';
const props = defineProps<{ content?: FeedbackContent }>();
const component = computed(() => {
  const value = props.content;
  return value && (typeof value === 'object' || typeof value === 'function') ? toRaw(value) : undefined;
});
</script>

<template>
  <component v-if="component" :is="component" />
  <template v-else>{{ content }}</template>
</template>
