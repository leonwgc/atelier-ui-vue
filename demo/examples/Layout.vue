<script setup lang="ts">
import { LayoutHeader as AtLayoutHeader } from 'atelier-ui-vue/layout';
import { LayoutSider as AtLayoutSider } from 'atelier-ui-vue/layout';
import { LayoutContent as AtLayoutContent } from 'atelier-ui-vue/layout';
import { LayoutFooter as AtLayoutFooter } from 'atelier-ui-vue/layout';
import { Layout as AtLayout } from 'atelier-ui-vue/layout';
</script>

<template>
  <AtLayout><AtLayoutHeader>Header</AtLayoutHeader><AtLayoutSider>Sidebar</AtLayoutSider><AtLayoutContent>Canvas</AtLayoutContent><AtLayoutFooter>Footer</AtLayoutFooter></AtLayout>
</template>
