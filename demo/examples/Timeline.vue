<script setup lang="ts">
import { Timeline as AtTimeline } from 'atelier-ui-vue/timeline';
</script>

<template>
  <AtTimeline :items="[{'key':'one','content':'Draft saved','label':'09:30'},{'key':'two','content':'Review','label':'11:30'}]" />
</template>
