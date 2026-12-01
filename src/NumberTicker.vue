<script setup lang="ts">
import './styles/theme.css';
import './styles/number-ticker.css';
import { computed, ref, watch, onMounted } from 'vue';
import { getFormatLocale, useLocale } from './locale';
const props = withDefaults(
  defineProps<{
    value: number;
    startValue?: number;
    duration?: number;
    delay?: number;
    decimals?: number;
    locale?: string;
    prefix?: string;
    suffix?: string;
  }>(),
  { startValue: 0, duration: 1200, delay: 0, decimals: 0, prefix: '', suffix: '' },
);
const language = useLocale();
const current = ref(props.startValue);
const formatter = computed(
  () =>
    new Intl.NumberFormat(getFormatLocale(props.locale ?? language.formatLocale, language.formatLocale), {
      minimumFractionDigits: props.decimals,
      maximumFractionDigits: props.decimals,
    }),
);
onMounted(() =>
  watch(
    () => [props.startValue, props.value, props.duration, props.delay] as const,
    ([from, to, duration, delay], _, clean) => {
      if (duration <= 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        current.value = to;
        return;
      }
      let frame = 0;
      let start: number | undefined;
      current.value = from;
      function animate(time: number) {
        start ??= time;
        const progress = Math.min((time - start) / duration, 1);
        current.value = from + (to - from) * (1 - (1 - progress) ** 3);
        if (progress < 1) frame = requestAnimationFrame(animate);
      }
      const timer = window.setTimeout(
        () => {
          frame = requestAnimationFrame(animate);
        },
        Math.max(0, delay),
      );
      clean(() => {
        clearTimeout(timer);
        cancelAnimationFrame(frame);
      });
    },
    { immediate: true },
  ),
);
</script>

<template>
  <span class="at-number-ticker" :aria-label="prefix + formatter.format(value) + suffix" aria-live="off"
    >{{ prefix }}{{ formatter.format(current) }}{{ suffix }}</span
  >
</template>
