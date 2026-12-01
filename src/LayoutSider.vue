<script setup lang="ts">
import './styles/theme.css';
import './styles/layout.css';
import { cssLength } from './internal/layout';
withDefaults(defineProps<{ width?: number | string }>(), { width: 220 });
</script>

<template>
  <aside class="at-layout__sider" :style="{ width: cssLength(width) }"><slot /></aside>
</template>
