<script setup lang="ts">
import { InputNumber as AtInputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <AtInputNumber label="Copies" :step="2" :min="0" :max="20" :defaultValue="4" />
</template>
