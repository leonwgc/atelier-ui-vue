<script setup lang="ts">
import './styles/theme.css';
import './styles/message.css';
import { ref, watch } from 'vue';
import { useLocale } from './locale';
import { useClient } from './internal/overlayLifecycle';
import type { MessageType } from './internal/overlayTypes';
const props = withDefaults(defineProps<{ type?: MessageType; content?: string; duration?: number }>(), {
  type: 'info',
  duration: 4000,
});
const emit = defineEmits<{ (e: 'close'): void }>();
const pack = useLocale();
const visible = ref(true);
const mounted = useClient();
function close() {
  if (visible.value) {
    visible.value = false;
    emit('close');
  }
}
watch([mounted, visible, () => props.duration], ([ready, shown, ms], _, cleanup) => {
  if (ready && shown && ms) {
    const timer = setTimeout(close, ms);
    cleanup(() => clearTimeout(timer));
  }
});
</script>

<template>
  <div
    v-if="visible"
    :class="['at-message', 'at-message--' + type]"
    :role="type === 'error' ? 'alert' : 'status'"
  >
    <span aria-hidden="true">{{ type === 'success' ? '✓' : type === 'error' ? '!' : '·' }}</span
    ><slot>{{ content }}</slot>
    <button type="button" :aria-label="pack.t('common.closeMessage')" @click="close">×</button>
  </div>
</template>
