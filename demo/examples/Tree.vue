<script setup lang="ts">
import { Tree as AtTree } from 'atelier-ui-vue/tree';
</script>

<template>
  <AtTree :treeData="[{'key':'materials','title':'Materials','children':[{'key':'paper','title':'Paper'},{'key':'canvas','title':'Canvas'}]}]" :defaultExpandedKeys="['materials']" checkable />
</template>
