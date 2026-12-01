<script lang="ts">
export interface BreadcrumbItem {
  title?: string;
  href?: string;
  onClick?: () => void;
}
export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  separator?: string;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/breadcrumb.css';
import { useLocale } from './locale';
withDefaults(defineProps<BreadcrumbProps>(), { separator: '/' });
const locale = useLocale();
</script>

<template>
  <nav class="at-breadcrumb" :aria-label="locale.t('breadcrumb.label')">
    <ol>
      <li
        v-for="(item, i) in items"
        :key="item.href ?? i"
        :aria-current="i === items.length - 1 ? 'page' : undefined"
      >
        <a v-if="item.href && i < items.length - 1" :href="item.href" @click="item.onClick?.()"
          ><slot name="title" :item="item">{{ item.title }}</slot></a
        >
        <button v-else-if="item.onClick && i < items.length - 1" type="button" @click="item.onClick()">
          <slot name="title" :item="item">{{ item.title }}</slot>
        </button>
        <span v-else
          ><slot name="title" :item="item">{{ item.title }}</slot></span
        >
        <span v-if="i < items.length - 1" class="at-breadcrumb__separator" aria-hidden="true"
          ><slot name="separator">{{ separator }}</slot></span
        >
      </li>
    </ol>
  </nav>
</template>
