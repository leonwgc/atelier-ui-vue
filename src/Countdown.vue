<script lang="ts">
import type { CSSProperties } from 'vue';
export interface CountdownProps {
  value: Date | number;
  format?: string;
  title?: string;
  prefix?: string;
  suffix?: string;
  loading?: boolean;
  valueStyle?: CSSProperties;
  size?: 'sm' | 'md' | 'lg';
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/statistic.css';
import { computed, onMounted, ref, watch } from 'vue';
import Statistic, { formatCountdown } from './Statistic.vue';
const props = withDefaults(defineProps<CountdownProps>(), { format: 'HH:mm:ss' });
const emit = defineEmits<{ finish: []; change: [number] }>();
const target = computed(() => Number(props.value));
const remaining = ref(Math.max(0, target.value - Date.now()));
onMounted(() =>
  watch(
    [target, () => props.format],
    (_, __, cleanup) => {
      let finished = false;
      function tick() {
        remaining.value = Math.max(0, target.value - Date.now());
        emit('change', remaining.value);
        if (!remaining.value && !finished) {
          finished = true;
          emit('finish');
        }
      }
      tick();
      const id = window.setInterval(tick, /S/.test(props.format) ? 50 : 1000 / 30);
      cleanup(() => window.clearInterval(id));
    },
    { immediate: true },
  ),
);
</script>

<template>
  <Statistic
    class="at-statistic--countdown"
    :title="title"
    :value="formatCountdown(remaining, format)"
    :prefix="prefix"
    :suffix="suffix"
    :loading="loading"
    :size="size"
    :value-style="valueStyle"
  >
    <template v-if="$slots.prefix" #prefix><slot name="prefix" /></template>
    <template v-if="$slots.suffix" #suffix><slot name="suffix" /></template>
    <template v-if="$slots.title" #title><slot name="title" /></template>
  </Statistic>
</template>
