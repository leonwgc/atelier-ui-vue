<script setup lang="ts">
import { Transfer as AtTransfer } from 'atelier-ui-vue/transfer';
</script>

<template>
  <AtTransfer :dataSource="[{'key':'a','title':'Canvas'},{'key':'b','title':'Paper'}]" :defaultTargetKeys="['b']" showSearch />
</template>
