<script setup lang="ts">
import { Calendar as AtCalendar } from 'atelier-ui-vue/calendar';
</script>

<template>
  <AtCalendar :defaultValue="new Date(2025, 3, 3)" />
</template>
