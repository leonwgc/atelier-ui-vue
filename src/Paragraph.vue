<script setup lang="ts">
import './styles/theme.css';
import './styles/typography.css';
import TypographyElement from './internal/TypographyElement.vue';
import type { ParagraphProps } from './internal/typography';
const props = defineProps<ParagraphProps>();
</script>

<template>
  <TypographyElement v-bind="props" kind="paragraph"><slot /></TypographyElement>
</template>
