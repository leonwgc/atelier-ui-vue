<script setup lang="ts">
import { TreeSelect as AtTreeSelect } from 'atelier-ui-vue/tree-select';
</script>

<template>
  <AtTreeSelect :treeData="[{'label':'Material','value':'material','children':[{'label':'Canvas','value':'canvas'},{'label':'Paper','value':'paper'},{'label':'Glass','value':'glass','disabled':true}]}]" label="Material" />
</template>
