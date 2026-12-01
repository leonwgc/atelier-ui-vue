<script setup lang="ts">
import './styles/theme.css';
import './styles/grid.css';
import { gridSizes, type GridSize } from './internal/layout';
withDefaults(defineProps<{ span?: GridSize }>(), { span: 12 });
</script>

<template>
  <div class="at-grid__col" :style="gridSizes('span', span, 12, 1)"><slot /></div>
</template>
