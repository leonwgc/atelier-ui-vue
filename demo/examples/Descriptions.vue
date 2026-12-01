<script setup lang="ts">
import { Descriptions as AtDescriptions } from 'atelier-ui-vue/descriptions';
</script>

<template>
  <AtDescriptions :items="[{'key':'name','label':'Name','children':'Canvas'},{'key':'stock','label':'Stock','children':'18'}]" title="Inventory" />
</template>
