<script setup lang="ts">
import { ref, watch } from 'vue';
import type { MentionOption } from './select-types';
import InputHighlight from './InputHighlight.vue';
const p = defineProps<{
  id: string;
  label?: string;
  kind: 'mentions' | 'autocomplete';
  items: MentionOption[];
  active: number;
  query: string;
  modelValue?: string;
  highlight?: boolean;
  empty?: string;
}>();
defineEmits<{ hover: [index: number]; select: [option: MentionOption] }>();
const list = ref<HTMLElement | null>(null);
watch(
  () => p.active,
  (i) => {
    const row = list.value?.querySelector<HTMLElement>('[data-index="' + i + '"]');
    if (row && list.value) {
      if (row.offsetTop < list.value.scrollTop) list.value.scrollTop = row.offsetTop;
      else if (row.offsetTop + row.offsetHeight > list.value.scrollTop + list.value.clientHeight)
        list.value.scrollTop = row.offsetTop + row.offsetHeight - list.value.clientHeight;
    }
  },
  { flush: 'post' },
);
const selected = (o: MentionOption, i: number) =>
  p.kind === 'mentions' ? p.active === i : o.value === p.modelValue;
</script>

<template>
  <ul
    ref="list"
    :id="id"
    class="at-popup__list"
    :class="'at-' + kind + '__list'"
    role="listbox"
    :aria-label="label"
  >
    <li v-if="!items.length" class="at-popup__empty"
      ><slot name="empty">{{ empty }}</slot></li
    >
    <li
      v-for="(o, i) in items"
      :id="id + '-' + i"
      :key="o.value"
      :data-index="i"
      role="option"
      :aria-selected="selected(o, i)"
      :aria-disabled="o.disabled || undefined"
      :class="[
        'at-option',
        {
          'at-option--active': i === active,
          'at-option--selected': kind === 'autocomplete' && selected(o, i),
          'at-option--disabled': o.disabled,
        },
      ]"
      @mouseenter="!o.disabled && $emit('hover', i)"
      @click="!o.disabled && $emit('select', o)"
    >
      <slot name="option" :option="o" :active="active === i" :query="query">
        <span
          v-if="kind === 'mentions'"
          :class="['at-mentions__avatar', !o.avatar && 'at-mentions__avatar--initial']"
          >{{ o.avatar ?? o.value.slice(0, 1) }}</span
        >
        <span class="at-option__label"
          ><InputHighlight :text="o.label ?? o.value" :query="highlight ? query : ''" /><small
            v-if="o.description"
            class="at-option__description"
            >{{ o.description }}</small
          ></span
        >
      </slot>
    </li>
  </ul>
</template>
