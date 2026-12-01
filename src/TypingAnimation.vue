<script setup lang="ts">
import './styles/theme.css';
import './styles/typing-animation.css';
import { onMounted, ref, watch } from 'vue';
const props = withDefaults(
  defineProps<{
    words: string[];
    typeSpeed?: number;
    deleteSpeed?: number;
    pauseDuration?: number;
    loop?: boolean;
    cursor?: boolean;
  }>(),
  { typeSpeed: 75, deleteSpeed: 38, pauseDuration: 1300, loop: true, cursor: true },
);
const text = ref('');
onMounted(() =>
  watch(
    () => [props.words.join('\u0000'), props.typeSpeed, props.deleteSpeed, props.pauseDuration, props.loop],
    (_, previous, clean) => {
      const words = [...props.words];
      text.value = '';
      if (!words.length) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        text.value = words[0];
        return;
      }
      let word = 0;
      let position = 0;
      let deleting = false;
      let timer = window.setTimeout(tick, Math.max(0, props.typeSpeed));
      function tick() {
        const value = words[word];
        position = deleting ? Math.max(0, position - 1) : position + 1;
        text.value = value.slice(0, position);
        if (!deleting && position >= value.length) {
          deleting = true;
          timer = window.setTimeout(tick, props.pauseDuration);
          return;
        }
        if (deleting && position === 0) {
          if (!props.loop && word === words.length - 1) {
            text.value = value;
            return;
          }
          deleting = false;
          word = (word + 1) % words.length;
        }
        timer = window.setTimeout(tick, deleting ? props.deleteSpeed : props.typeSpeed);
      }
      clean(() => clearTimeout(timer));
    },
    { immediate: true },
  ),
);
</script>

<template>
  <span class="at-typing-animation" :class="{ 'at-typing-animation--cursor': cursor }" aria-live="off">{{
    text
  }}</span>
</template>
