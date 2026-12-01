<script setup lang="ts">
import './styles/theme.css';
import './styles/typography.css';
import TypographyElement from './internal/TypographyElement.vue';
import type { LinkProps } from './internal/typography';
const props = defineProps<LinkProps>();
</script>

<template>
  <TypographyElement v-bind="props" kind="link"><slot /></TypographyElement>
</template>
