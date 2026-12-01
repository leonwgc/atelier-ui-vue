<script setup lang="ts">
import { ref } from 'vue';
import { Drawer as AtDrawer } from 'atelier-ui-vue/drawer';
import { Button as AtButton } from 'atelier-ui-vue/button';
const open = ref(false);
</script>

<template>
  <AtButton @click="open = true">Open</AtButton>
  <AtDrawer title="Sketchbook" v-model:open="open">Notes and drawings</AtDrawer>
</template>
