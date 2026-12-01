<script setup lang="ts">
import { Segmented as AtSegmented } from 'atelier-ui-vue/segmented';
</script>

<template>
  <AtSegmented :options="[{'label':'Canvas','value':'canvas'},{'label':'Paper','value':'paper'},{'label':'Glass','value':'glass','disabled':true}]" defaultValue="canvas" />
</template>
