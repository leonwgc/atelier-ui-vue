<script setup lang="ts">
import { ref } from 'vue';
import { Tour as AtTour } from 'atelier-ui-vue/tour';
import { Button as AtButton } from 'atelier-ui-vue/button';
const open = ref(false);
</script>

<template>
  <AtButton @click="open = true">Open</AtButton>
  <AtTour :steps="[{'title':'Sketchbook','description':'Start a new draft.'},{'title':'Review','description':'Read your notes.'}]" v-model:open="open" />
</template>
