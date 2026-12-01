<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
defineProps<{ action: () => void }>();
</script>
<template>
  <Button @click.stop="action" @keydown.stop><slot /></Button>
</template>
