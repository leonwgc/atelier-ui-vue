<script setup lang="ts">
import { Menu as AtMenu } from 'atelier-ui-vue/menu';
</script>

<template>
  <AtMenu :items="[{'key':'draft','label':'Draft'},{'key':'review','label':'Review'}]" defaultSelectedKey="draft" />
</template>
