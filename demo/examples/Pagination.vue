<script setup lang="ts">
import { ref } from 'vue';
import { Pagination as AtPagination } from 'atelier-ui-vue/pagination';
const page = ref(1);
const pageSize = ref(8);
</script>

<template>
  <AtPagination :total="50" showSizeChanger :current="page" :page-size="pageSize" @change="(next, size) => { page = next; pageSize = size; }" />
</template>
