<script setup lang="ts">
import './styles/theme.css';
import './styles/typography.css';
import TypographyElement from './internal/TypographyElement.vue';
import type { TextProps } from './internal/typography';
const props = defineProps<TextProps>();
</script>

<template>
  <TypographyElement v-bind="props" kind="text"><slot /></TypographyElement>
</template>
