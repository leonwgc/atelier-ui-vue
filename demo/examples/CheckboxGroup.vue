<script setup lang="ts">
import { CheckboxGroup as AtCheckboxGroup } from 'atelier-ui-vue/checkbox';
</script>

<template>
  <AtCheckboxGroup :options="[{'label':'Canvas','value':'canvas'},{'label':'Paper','value':'paper'},{'label':'Glass','value':'glass','disabled':true}]" :defaultValue="['canvas']" />
</template>
