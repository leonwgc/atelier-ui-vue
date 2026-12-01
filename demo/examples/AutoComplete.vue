<script setup lang="ts">
import { AutoComplete as AtAutoComplete } from 'atelier-ui-vue/auto-complete';
</script>

<template>
  <AtAutoComplete :options="[{'label':'Canvas','value':'canvas'},{'label':'Paper','value':'paper'},{'label':'Glass','value':'glass','disabled':true}]" label="Material" placeholder="Canvas" />
</template>
