<script lang="ts">
export interface ListItemProps {
  actions?: string[];
  extra?: string;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/list.css';
defineProps<ListItemProps>();
</script>

<template>
  <div class="at-list__item">
    <div class="at-list__item-main">
      <div class="at-list__item-content"><slot /></div>
      <ul v-if="actions?.length || $slots.actions" class="at-list__actions">
        <slot name="actions">
          <li v-for="(action, i) in actions" :key="i" class="at-list__action">
            <slot name="action" :action="action" :index="i">{{ action }}</slot>
          </li>
        </slot>
      </ul>
    </div>
    <div v-if="extra || $slots.extra" class="at-list__item-extra">
      <slot name="extra">{{ extra }}</slot>
    </div>
  </div>
</template>
