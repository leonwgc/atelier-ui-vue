<script setup lang="ts">
import { RadioGroup as AtRadioGroup } from 'atelier-ui-vue/radio';
</script>

<template>
  <AtRadioGroup :options="[{'label':'Canvas','value':'canvas'},{'label':'Paper','value':'paper'},{'label':'Glass','value':'glass','disabled':true}]" defaultValue="paper" />
</template>
