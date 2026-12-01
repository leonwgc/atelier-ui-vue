<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import Image from '../Image.vue';
const p = defineProps<{ file: File }>();
const src = ref('');
watchEffect((clean) => {
  if (typeof URL.createObjectURL !== 'function') return;
  const url = URL.createObjectURL(p.file);
  src.value = url;
  clean(() => URL.revokeObjectURL(url));
});
</script>

<template>
  <Image v-if="src" :src="src" :alt="file.name" :width="60" :height="60" fit="cover" preview />
</template>
