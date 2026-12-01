<script setup lang="ts">
import { defineAsyncComponent, onMounted, onBeforeUnmount, ref } from 'vue';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
const overrides = ref({});
const change = (event: Event) => { overrides.value = (event as CustomEvent).detail; };
onMounted(() => window.addEventListener('atelier:fixture', change));
onBeforeUnmount(() => window.removeEventListener('atelier:fixture', change));
const query = new URLSearchParams(location.search);
const files = import.meta.glob('../../demo/examples/*.vue');
const example = defineAsyncComponent(files['../../demo/examples/' + query.get('case') + '.vue']);
const scheme = query.get('theme') === 'dark' ? 'dark' : 'light';
</script>
<template>
  <ConfigProvider :color-scheme="scheme" :locale="query.get('locale') ?? 'zh-CN'">
    <section id="example"><component :is="example" v-bind="overrides" /></section>
  </ConfigProvider>
</template>
