<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { ConfigProvider as AtConfigProvider } from 'atelier-ui-vue/config-provider';
</script>

<template>
  <AtConfigProvider colorScheme="dark"><AtButton variant="primary">Save</AtButton></AtConfigProvider>
</template>
