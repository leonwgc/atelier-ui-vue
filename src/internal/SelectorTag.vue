<script setup lang="ts">
import { useLocale } from '../locale';
import InputGlyph from './InputGlyph.vue';
defineProps<{ label: string; disabled?: boolean }>();
defineEmits<{ remove: [] }>();
const { t } = useLocale();
</script>

<template>
  <span class="at-selector__tag"
    ><span class="at-selector__tag-label"
      ><slot>{{ label }}</slot></span
    ><button
      v-if="!disabled"
      type="button"
      tabindex="-1"
      class="at-selector__tag-remove"
      :aria-label="t('common.remove') + ' ' + label"
      @mousedown.prevent
      @click.stop="$emit('remove')"
      ><InputGlyph name="close" :size="10" /></button
  ></span>
</template>
