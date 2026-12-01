<script setup lang="ts">
import '../styles/selector.css';
import InputGlyph from './InputGlyph.vue';
import { useLocale } from '../locale';
import type { FieldSize } from './input-state';
withDefaults(
  defineProps<{
    size?: FieldSize;
    status?: string;
    open?: boolean;
    disabled?: boolean;
    hasValue?: boolean;
    allowClear?: boolean;
  }>(),
  { size: 'md' },
);
defineEmits<{ clear: [] }>();
const { t } = useLocale();
</script>

<template>
  <div
    :class="[
      'at-selector',
      'at-selector--' + size,
      status && 'at-selector--' + status,
      { 'at-selector--open': open, 'at-selector--disabled': disabled },
    ]"
    :aria-disabled="disabled || undefined"
  >
    <span v-if="$slots.prefix" class="at-selector__adornment"><slot name="prefix" /></span>
    <slot />
    <button
      v-if="allowClear && hasValue && !disabled"
      type="button"
      tabindex="-1"
      class="at-selector__clear"
      :aria-label="t('common.clear')"
      @mousedown.prevent
      @click.stop="$emit('clear')"
      ><InputGlyph name="close" :size="12"
    /></button>
    <span class="at-selector__arrow" aria-hidden="true"
      ><slot name="suffix"><InputGlyph name="down" /></slot
    ></span>
  </div>
</template>
