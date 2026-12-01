<script setup lang="ts">
import { ref } from 'vue';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Empty } from 'atelier-ui-vue/empty';
import { Segmented } from 'atelier-ui-vue/segmented';
const locale = ref('zh-CN');
const options = [{ label: '中文', value: 'zh-CN' }, { label: 'English', value: 'en-US' }];
</script>
<template>
  <Segmented v-model="locale" :options="options" />
  <ConfigProvider :locale="locale"><Empty /></ConfigProvider>
</template>
