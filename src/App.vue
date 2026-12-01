<script setup lang="ts">
import './styles/theme.css';
import './styles/app.css';
import { provide } from 'vue';
import { useMessage, useNotification } from './internal/feedbackStore';
import type { NotificationOptions, MessageOptions } from './internal/overlayTypes';
import { useModal } from './internal/confirm';
import { appKey } from './internal/appContext';
const props = withDefaults(
  defineProps<{
    component?: 'div' | false;
    message?: Pick<MessageOptions, 'duration'>;
    notification?: Pick<NotificationOptions, 'duration' | 'placement'>;
  }>(),
  { component: 'div' },
);
const message = useMessage({
  get duration() {
    return props.message?.duration;
  },
});
const notification = useNotification({
  get duration() {
    return props.notification?.duration;
  },
  get placement() {
    return props.notification?.placement;
  },
});
provide(appKey, { message, notification, modal: useModal() });
</script>

<template>
  <div v-if="component !== false" class="at-app" v-bind="$attrs"><slot /></div>
  <slot v-else />
</template>
