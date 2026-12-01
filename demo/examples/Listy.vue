<script setup lang="ts">
import { Listy as AtListy } from 'atelier-ui-vue/listy';
</script>

<template>
  <AtListy :items="['Canvas','Paper','Glass']" :height="96" :itemHeight="32"><template #item="{ item }">{{ item }}</template></AtListy>
</template>
