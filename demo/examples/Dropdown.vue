<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Dropdown as AtDropdown } from 'atelier-ui-vue/dropdown';
</script>

<template>
  <AtDropdown :items="[{'key':'draft','label':'Draft'},{'key':'review','label':'Review'}]" showArrow><AtButton>Actions</AtButton></AtDropdown>
</template>
