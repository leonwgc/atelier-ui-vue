<script setup lang="ts">
import './styles/theme.css';
import './styles/avatar.css';
import { computed, ref, watch } from 'vue';
import { useLocale } from './locale';
const props = withDefaults(
  defineProps<{
    src?: string;
    shape?: 'circle' | 'square';
    alt?: string;
    name?: string;
    size?: 'sm' | 'md' | 'lg';
  }>(),
  { shape: 'circle', size: 'md' },
);
const { t } = useLocale();
const failed = ref(false);
watch(
  () => props.src,
  () => {
    failed.value = false;
  },
);
const showImage = computed(() => Boolean(props.src) && !failed.value);
</script>

<template>
  <span
    class="at-avatar"
    :class="[`at-avatar--${size}`, { 'at-avatar--square': shape === 'square' }]"
    :role="showImage ? undefined : 'img'"
    :aria-label="showImage ? undefined : (alt ?? name ?? t('avatar.label'))"
  >
    <img
      v-if="showImage"
      class="at-avatar__image"
      :src="src"
      :alt="alt ?? name ?? ''"
      @error="failed = true"
    />
    <span v-else class="at-avatar__fallback" aria-hidden="true">{{
      name?.trim().slice(0, 1).toUpperCase() || '?'
    }}</span>
  </span>
</template>
