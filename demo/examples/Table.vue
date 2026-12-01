<script setup lang="ts">
import { Table as AtTable } from 'atelier-ui-vue/table';
</script>

<template>
  <AtTable :columns="[{'key':'name','title':'Material','dataIndex':'name','sorter':true},{'key':'stock','title':'Stock','dataIndex':'stock'}]" :dataSource="[{'id':'a','name':'Canvas','stock':18},{'id':'b','name':'Paper','stock':24}]" rowKey="id" />
</template>
