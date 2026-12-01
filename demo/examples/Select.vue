<script setup lang="ts">
import { Select as AtSelect } from 'atelier-ui-vue/select';
</script>

<template>
  <AtSelect :options="[{'label':'Canvas','value':'canvas'},{'label':'Paper','value':'paper'},{'label':'Glass','value':'glass','disabled':true}]" label="Material" searchable allowClear defaultValue="paper" />
</template>
