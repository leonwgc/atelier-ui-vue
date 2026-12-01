<script setup lang="ts">
import type { AnchorItem } from '../Anchor.vue';
defineProps<{
  items: AnchorItem[];
  depth: number;
  active: string;
  direction: string;
  jump: (event: MouseEvent, item: AnchorItem) => void;
}>();
defineSlots<{ title?: (args: { item: AnchorItem }) => unknown }>();
</script>
<template>
  <ul class="at-anchor__list" :role="depth ? 'group' : undefined">
    <li v-for="item in items" :key="item.key ?? item.href" class="at-anchor__item">
      <a
        :href="item.href"
        class="at-anchor__link"
        :class="{ 'at-anchor__link--active': active === item.href }"
        :aria-current="active === item.href ? 'location' : undefined"
        :style="direction === 'vertical' ? { paddingLeft: 14 + depth * 14 + 'px' } : undefined"
        @click="jump($event, item)"
        ><slot name="title" :item="item">{{ item.title }}</slot></a
      >
      <AnchorLinks
        v-if="item.children?.length"
        :items="item.children"
        :depth="depth + 1"
        :active="active"
        :direction="direction"
        :jump="jump"
      >
        <template v-if="$slots.title" #title="args"><slot name="title" v-bind="args" /></template>
      </AnchorLinks>
    </li>
  </ul>
</template>
