<script setup lang="ts">
import { computed } from 'vue';
const p = defineProps<{ text: string; query: string }>();
const at = computed(() => (p.query ? p.text.toLocaleLowerCase().indexOf(p.query.toLocaleLowerCase()) : -1));
</script>

<template>
  <template v-if="at >= 0"
    >{{ text.slice(0, at) }}<mark>{{ text.slice(at, at + query.length) }}</mark
    >{{ text.slice(at + query.length) }}</template
  ><template v-else>{{ text }}</template>
</template>
