<script setup lang="ts">
import { ref, watch } from 'vue';
import InputHighlight from './InputHighlight.vue';
import InputGlyph from './InputGlyph.vue';
import type { SelectOption } from './select-types';
const props = defineProps<{
  rows: Array<{ group: string } | { index: number; option: SelectOption }>;
  active: number;
  listId: string;
  query: string;
  selected: string[];
  unavailable: (o: SelectOption) => boolean;
  multiple?: boolean;
  labelledBy?: string;
  label?: string;
  empty: string;
}>();
defineEmits<{ hover: [index: number]; select: [option: SelectOption] }>();
const list = ref<HTMLElement | null>(null);
watch(
  () => props.active,
  (i) =>
    list.value?.querySelector<HTMLElement>('[data-index="' + i + '"]')?.scrollIntoView({ block: 'nearest' }),
  { flush: 'post' },
);
</script>
<template>
  <ul
    ref="list"
    :id="listId"
    class="at-popup__list at-select__list"
    role="listbox"
    :aria-multiselectable="multiple || undefined"
    :aria-labelledby="labelledBy"
    :aria-label="label"
  >
    <li v-if="!rows.length" class="at-popup__empty"
      ><slot name="empty">{{ empty }}</slot></li
    >
    <template v-for="row in rows" :key="'group' in row ? 'group-' + row.group : row.option.value">
      <li v-if="'group' in row" role="presentation" class="at-popup__group">{{ row.group }}</li>
      <li
        v-else
        :id="listId + '-' + row.index"
        :data-index="row.index"
        role="option"
        :aria-selected="selected.includes(row.option.value)"
        :aria-disabled="unavailable(row.option) || undefined"
        :class="[
          'at-option',
          {
            'at-option--active': active === row.index,
            'at-option--selected': selected.includes(row.option.value),
            'at-option--disabled': unavailable(row.option),
          },
        ]"
        @mouseenter="!unavailable(row.option) && $emit('hover', row.index)"
        @click="$emit('select', row.option)"
      >
        <slot
          name="option"
          :option="row.option"
          :active="active === row.index"
          :selected="selected.includes(row.option.value)"
          :query="query"
          ><span v-if="row.option.icon" class="at-select__option-icon">{{ row.option.icon }}</span
          ><span class="at-option__label"
            ><InputHighlight :text="row.option.label" :query="query" /><small
              v-if="row.option.description"
              class="at-option__description"
              >{{ row.option.description }}</small
            ></span
          ><span class="at-option__check"><InputGlyph name="check" /></span
        ></slot>
      </li>
    </template>
  </ul>
</template>
