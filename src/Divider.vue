<script setup lang="ts">
import './styles/theme.css';
import './styles/divider.css';

const props = withDefaults(
  defineProps<{
    orientation?: 'horizontal' | 'vertical';
    dashed?: boolean;
    plain?: boolean;
  }>(),
  { orientation: 'horizontal' },
);
</script>

<template>
  <div
    role="separator"
    :aria-orientation="orientation"
    class="at-divider"
    :class="{
      'at-divider--vertical': orientation === 'vertical',
      'at-divider--with-text': orientation === 'horizontal' && $slots.default,
      'at-divider--dashed': dashed,
    }"
  >
    <span
      v-if="orientation === 'horizontal' && $slots.default"
      class="at-divider__text"
      :class="{ 'at-divider__text--plain': plain }"
      ><slot
    /></span>
  </div>
</template>
