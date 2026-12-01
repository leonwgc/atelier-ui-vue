<script setup lang="ts">
defineProps<{ tags: string[] }>();
</script>

<template>
  <component
    v-if="tags.length"
    :is="tags[0]"
    :class="['code', 'kbd', 'mark'].includes(tags[0]) ? 'at-typography__' + tags[0] : undefined"
  >
    <DecoratedText :tags="tags.slice(1)"><slot /></DecoratedText>
  </component>
  <slot v-else />
</template>
