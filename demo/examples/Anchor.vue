<script setup lang="ts">
import { Anchor as AtAnchor } from 'atelier-ui-vue/anchor';
</script>

<template>
  <AtAnchor :items="[{'href':'#draft','title':'Draft'},{'href':'#review','title':'Review'}]" :affix="false" />
</template>
