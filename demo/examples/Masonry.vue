<script setup lang="ts">
import { Masonry as AtMasonry } from 'atelier-ui-vue/masonry';
</script>

<template>
  <AtMasonry :items="['Canvas','Paper','Glass']" :columns="2" />
</template>
