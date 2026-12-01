<script setup lang="ts">
import { NumberTicker as AtNumberTicker } from 'atelier-ui-vue/number-ticker';
</script>

<template>
  <AtNumberTicker :value="1234" :decimals="2" prefix="$" />
</template>
