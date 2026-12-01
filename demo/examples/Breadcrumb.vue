<script setup lang="ts">
import { Breadcrumb as AtBreadcrumb } from 'atelier-ui-vue/breadcrumb';
</script>

<template>
  <AtBreadcrumb :items="[{'title':'Library','href':'#library'},{'title':'Sketchbook'}]" />
</template>
