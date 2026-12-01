<script setup lang="ts">
import { ref } from 'vue';
import { AutoComplete, Checkbox, Table, Typography } from 'atelier-ui-vue';
import { Select } from 'atelier-ui-vue/select';

const selected = ref('');
const term = ref('');
const options = [{ label: 'Red', value: 'red' }];
const rows = [{ id: 1, name: 'Ada' }];
</script>

<template>
  <Typography.Title :level="2">Colors</Typography.Title>
  <Checkbox.Group :options="options" />
  <Select v-model="selected" :options="options">
    <template #popup="{ menu, menuProps }"><component :is="menu" v-bind="menuProps" /></template>
    <template #option="{ option, selected: checked }">{{ checked }} {{ option.label }}</template>
  </Select>
  <AutoComplete v-model="term" :options="options">
    <template #popup="{ menu, menuProps }"><component :is="menu" v-bind="menuProps" /></template>
  </AutoComplete>
  <Table :data-source="rows" :columns="[{ key: 'name', title: 'Name' }]" :row-key="(row) => row.id" />
</template>
