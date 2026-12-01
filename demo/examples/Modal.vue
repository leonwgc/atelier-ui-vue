<script setup lang="ts">
import { ref } from 'vue';
import { Modal as AtModal } from 'atelier-ui-vue/modal';
import { Button as AtButton } from 'atelier-ui-vue/button';
const open = ref(false);
</script>

<template>
  <AtButton @click="open = true">Open</AtButton>
  <AtModal title="Sketchbook" v-model:open="open">Notes and drawings</AtModal>
</template>
