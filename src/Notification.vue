<script setup lang="ts">
import './styles/theme.css';
import './styles/notification.css';
import { useLocale } from './locale';
import type { MessageType, NotificationPlacement } from './internal/overlayTypes';
withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    type?: MessageType;
    placement?: NotificationPlacement;
    onClose?: () => void;
  }>(),
  { type: 'info', placement: 'top-right' },
);
const pack = useLocale();
</script>

<template>
  <aside
    :class="['at-notification', 'at-notification--' + placement, 'at-notification--' + type]"
    role="status"
  >
    <div>
      <strong
        ><slot name="title">{{ title }}</slot></strong
      >
      <p v-if="description || $slots.description">
        <slot name="description">{{ description }}</slot>
      </p>
    </div>
    <button v-if="onClose" type="button" :aria-label="pack.t('common.closeNotification')" @click="onClose">
      ×
    </button>
  </aside>
</template>
