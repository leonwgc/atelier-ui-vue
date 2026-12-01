<script setup lang="ts">
import './styles/theme.css';
import './styles/typography.css';
import TypographyElement from './internal/TypographyElement.vue';
import type { TitleProps } from './internal/typography';
const props = defineProps<TitleProps>();
</script>

<template>
  <TypographyElement v-bind="props" kind="title"><slot /></TypographyElement>
</template>
