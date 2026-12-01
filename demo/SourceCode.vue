<script setup lang="ts">
import { computed } from 'vue';
const props = defineProps<{ source: string }>();
// Preserve whitespace and escape content with Vue text interpolation.
const tokens = computed(() => {
  const tokens: { text: string; kind?: string }[] = [];
  const syntax =
    /(<\/?[\w.-]+)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(import|from|const|let|function|return|if|else|type|async|await|true|false|null)\b/g;
  let cursor = 0;
  for (const item of props.source.matchAll(syntax)) {
    const index = item.index ?? 0;
    if (index > cursor) tokens.push({ text: props.source.slice(cursor, index) });
    tokens.push({ text: item[0], kind: item[1] ? 'tag' : item[2] ? 'string' : 'keyword' });
    cursor = index + item[0].length;
  }
  if (cursor < props.source.length) tokens.push({ text: props.source.slice(cursor) });
  return tokens;
});
</script>
<template>
  <code
    ><span v-for="(token, i) in tokens" :key="i" :class="token.kind && 'code-' + token.kind">{{
      token.text
    }}</span></code
  >
</template>
