<script setup lang="ts">
import { Mentions as AtMentions } from 'atelier-ui-vue/mentions';
</script>

<template>
  <AtMentions :options="['Alex','Sam']" placeholder="@" />
</template>
