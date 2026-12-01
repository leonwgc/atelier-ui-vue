<script setup lang="ts">
import './styles/theme.css';
import './styles/grid.css';
import { cssLength, gridSizes, type GridSize } from './internal/layout';
withDefaults(defineProps<{ columns?: GridSize; gap?: number | string }>(), { columns: 24, gap: 16 });
</script>

<template>
  <div class="at-grid" :style="{ ...gridSizes('columns', columns, 24, 2), gap: cssLength(gap) }">
    <slot />
  </div>
</template>
