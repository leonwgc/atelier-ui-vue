<script setup lang="ts">
import StaticContent from './StaticContent.vue';
import type { DropdownItem } from './overlayTypes';
defineSlots<{ item?(props: { item: DropdownItem; active: boolean }): unknown }>();
defineProps<{
  items: DropdownItem[];
  active: string | undefined;
  indices: Map<string, number>;
  menuId: string;
}>();
const emit = defineEmits<{ (e: 'activate' | 'select', item: DropdownItem): void }>();
</script>

<template>
  <template v-for="item in items" :key="item.key">
    <li v-if="item.type === 'divider'" role="separator" class="at-dropdown__divider"></li>
    <li v-else-if="item.type === 'group'" role="presentation" class="at-dropdown__group">
      <span class="at-dropdown__group-label"><StaticContent :content="item.label" /></span>
      <ul role="group">
        <DropdownRows
          :items="item.children ?? []"
          :active="active"
          :indices="indices"
          :menu-id="menuId"
          @activate="emit('activate', $event)"
          @select="emit('select', $event)"
        >
          <template v-if="$slots.item" #item="scope"><slot name="item" v-bind="scope" /></template>
        </DropdownRows>
      </ul>
    </li>
    <li
      v-else
      :id="menuId + '-item-' + indices.get(item.key)"
      role="menuitem"
      :aria-disabled="item.disabled || undefined"
      class="at-dropdown__item"
      :class="{
        'at-dropdown__item--active': active === item.key,
        'at-dropdown__item--disabled': item.disabled,
        'at-dropdown__item--danger': item.danger,
      }"
      @mouseenter="!item.disabled && emit('activate', item)"
      @click="!item.disabled && emit('select', item)"
    >
      <slot name="item" :item="item" :active="active === item.key">
        <span v-if="item.icon" class="at-dropdown__icon"><StaticContent :content="item.icon" /></span>
        <span class="at-dropdown__label"><StaticContent :content="item.label" /></span>
        <span v-if="item.extra" class="at-dropdown__extra"><StaticContent :content="item.extra" /></span>
      </slot>
    </li>
  </template>
</template>
