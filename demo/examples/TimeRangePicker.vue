<script setup lang="ts">
import { TimePicker as AtTimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <AtTimePicker.RangePicker :defaultValue="['09:30','10:30']" />
</template>
