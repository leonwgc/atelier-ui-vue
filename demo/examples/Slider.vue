<script setup lang="ts">
import { Slider as AtSlider } from 'atelier-ui-vue/slider';
</script>

<template>
  <AtSlider :min="0" :max="100" :defaultValue="40" label="Opacity" showValue />
</template>
