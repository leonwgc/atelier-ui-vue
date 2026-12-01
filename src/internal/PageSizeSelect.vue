<script setup lang="ts">
import { computed } from 'vue';
import { Select } from '../entries/select';
import { useLocale } from '../locale';
import '../styles/page-size-select.css';
const props = defineProps<{ value: number; options: number[] }>();
const emit = defineEmits<{ change: [number] }>();
const locale = useLocale();
const options = computed(() =>
  (props.options.includes(props.value) ? props.options : [...props.options, props.value]).map((v) => ({
    label: String(v),
    value: String(v),
  })),
);
</script>
<template>
  <div class="at-page-size">
    <span>{{ locale.t('pagination.perPage') }}</span>
    <Select
      size="sm"
      :aria-label="locale.t('pagination.pageSize')"
      :options="options"
      :model-value="String(value)"
      popup-class-name="at-page-size__popup"
      @change="(v: unknown) => typeof v === 'string' && emit('change', Number(v))"
    />
    <span>{{ locale.t('pagination.items') }}</span>
  </div>
</template>
