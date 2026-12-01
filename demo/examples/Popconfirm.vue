<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Popconfirm as AtPopconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <AtPopconfirm title="Remove draft?" description="This will remove the selected draft."><AtButton>Remove</AtButton></AtPopconfirm>
</template>
