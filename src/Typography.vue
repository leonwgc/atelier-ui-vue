<script setup lang="ts">
import './styles/theme.css';
import './styles/typography.css';
withDefaults(defineProps<{ as?: 'article' | 'section' | 'div' }>(), { as: 'article' });
</script>

<template>
  <component :is="as" class="at-typography-root"><slot /></component>
</template>
