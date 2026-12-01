<script setup lang="ts">
import { Statistic as AtStatistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <AtStatistic :value="1234.5" title="Inventory" :precision="2" trend="up" />
</template>
