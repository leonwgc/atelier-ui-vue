<script setup lang="ts">
import InputGlyph from './InputGlyph.vue';
import { useLocale } from '../locale';
defineProps<{ direction: 1 | -1; inline?: boolean; disabled?: boolean }>();
defineEmits<{ start: [direction: 1 | -1]; stop: [] }>();
const { t } = useLocale();
</script>

<template>
  <button
    type="button"
    tabindex="-1"
    class="at-input-number__step"
    :class="{ 'at-input-number__step--inline': inline }"
    :disabled="disabled"
    :aria-label="t(direction === 1 ? 'inputNumber.increase' : 'inputNumber.decrease')"
    @pointerdown.prevent="$emit('start', direction)"
    @pointerup="$emit('stop')"
    @pointerleave="$emit('stop')"
    @pointercancel="$emit('stop')"
    @click="
      !$event.detail && $emit('start', direction);
      !$event.detail && $emit('stop');
    "
    ><InputGlyph
      :name="inline ? (direction === 1 ? 'plus' : 'minus') : 'down'"
      :size="inline ? 14 : 12"
      :style="!inline && direction === 1 ? { transform: 'rotate(180deg)' } : undefined"
  /></button>
</template>
