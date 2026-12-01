<script setup lang="ts">
import { Tabs as AtTabs } from 'atelier-ui-vue/tabs';
</script>

<template>
  <AtTabs :items="[{'key':'one','label':'Draft','children':'Prepare the draft.'},{'key':'two','label':'Review','children':'Review the changes.'}]" />
</template>
