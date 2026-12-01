<script setup lang="ts">
withDefaults(
  defineProps<{
    name:
      | 'down'
      | 'right'
      | 'left'
      | 'close'
      | 'check'
      | 'clock'
      | 'search'
      | 'plus'
      | 'minus'
      | 'star'
      | 'eye';
    size?: number;
    crossed?: boolean;
  }>(),
  { size: 16 },
);
const paths = {
  down: 'm6 9 6 6 6-6',
  right: 'm9 6 6 6-6 6',
  left: 'm15 6-6 6 6 6',
  close: 'M6 6l12 12M18 6 6 18',
  check: 'm5 12 4.5 4.5L19 7',
  clock: 'M12 7v5l3 2',
  search: 'm20 20-4-4',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  star: 'M12 2.5l2.95 6.26 6.85.84-5.05 4.72 1.3 6.78L12 17.77 5.95 21.1l1.3-6.78L2.2 9.6l6.85-.84L12 2.5z',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z',
};
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="name === 'star' ? 'currentColor' : 'none'"
    :stroke="name === 'star' ? undefined : 'currentColor'"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <circle v-if="name === 'clock'" cx="12" cy="12" r="9" />
    <circle v-if="name === 'search'" cx="11" cy="11" r="7" />
    <path :d="paths[name]" />
    <circle v-if="name === 'eye'" cx="12" cy="12" r="3" />
    <path v-if="name === 'eye' && crossed" d="m3 3 18 18" />
  </svg>
</template>
