<script setup lang="ts">
import './styles/theme.css';
import './styles/skeleton.css';
import { computed } from 'vue';
import { useLocale } from './locale';
const props = withDefaults(
  defineProps<{
    loading?: boolean;
    active?: boolean;
    avatar?: boolean;
    title?: boolean;
    paragraph?: boolean | { rows?: number };
  }>(),
  { loading: true, title: true, paragraph: true },
);
const { t } = useLocale();
const rows = computed(() =>
  typeof props.paragraph === 'object' ? Math.max(1, Math.floor(props.paragraph.rows ?? 3)) : 3,
);
</script>

<template>
  <slot v-if="!loading" />
  <div
    v-else
    class="at-skeleton"
    :class="{ 'at-skeleton--active': active }"
    role="status"
    aria-busy="true"
    :aria-label="t('common.loadingContent')"
  >
    <div class="at-skeleton__avatar-row">
      <span v-if="avatar" class="at-skeleton__avatar" />
      <div v-if="title || paragraph" class="at-skeleton__body">
        <span v-if="title" class="at-skeleton__title" />
        <div v-if="paragraph" class="at-skeleton__paragraph">
          <span v-for="i in rows" :key="i" :style="{ width: i === rows ? '62%' : '100%' }" />
        </div>
      </div>
    </div>
  </div>
</template>
