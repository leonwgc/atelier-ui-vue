<script setup lang="ts">
import { List as AtList } from 'atelier-ui-vue/list';
</script>

<template>
  <AtList :dataSource="['Canvas','Paper']" bordered><template #item="{ item }">{{ item }}</template></AtList>
</template>
