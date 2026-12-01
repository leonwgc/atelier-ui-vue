<script setup lang="ts">
import { Collapse as AtCollapse } from 'atelier-ui-vue/collapse';
</script>

<template>
  <AtCollapse :items="[{'key':'one','title':'Draft','children':'Prepare the draft.'},{'key':'two','title':'Review','children':'Review the changes.'}]" />
</template>
