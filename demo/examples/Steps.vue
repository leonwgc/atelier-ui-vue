<script setup lang="ts">
import { Steps as AtSteps } from 'atelier-ui-vue/steps';
</script>

<template>
  <AtSteps :current="1" :items="[{'title':'Draft'},{'title':'Review'},{'title':'Publish'}]" />
</template>
