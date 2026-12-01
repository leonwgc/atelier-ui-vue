<script setup lang="ts">
import { Cascader as AtCascader } from 'atelier-ui-vue/cascader';
</script>

<template>
  <AtCascader :options="[{'label':'Material','value':'material','children':[{'label':'Canvas','value':'canvas'},{'label':'Paper','value':'paper'},{'label':'Glass','value':'glass','disabled':true}]}]" label="Material" />
</template>
