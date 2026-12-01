<script setup lang="ts">
import './styles/theme.css';
import './styles/drawer.css';
import { ref } from 'vue';
import { useConfig, themeStyle } from './config';
import { useLocale } from './locale';
import { cssLength } from './internal/layout';
import { overlayId, useDialog, useClient } from './internal/overlayLifecycle';
const props = withDefaults(
  defineProps<{
    open: boolean;
    title?: string;
    placement?: 'left' | 'right' | 'top' | 'bottom';
    width?: number | string;
    height?: number | string;
    maskClosable?: boolean;
    closeOnEscape?: boolean;
  }>(),
  { placement: 'right', width: 420, height: 320, maskClosable: true, closeOnEscape: true },
);
const emit = defineEmits<{ (e: 'close'): void; (e: 'update:open', open: boolean): void }>();
const panel = ref<HTMLElement | null>(null);
const mounted = useClient();
const config = useConfig();
const pack = useLocale();
const id = overlayId();
function close() {
  emit('update:open', false);
  emit('close');
}
useDialog(panel, () => props.closeOnEscape, close);
</script>

<template>
  <Teleport v-if="mounted && open" to="body">
    <div
      class="at-drawer-mask"
      :data-at-theme="config.colorScheme"
      :style="themeStyle(config)"
      @mousedown.self="maskClosable && close()"
    >
      <div
        ref="panel"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        :aria-label="title || $slots.title ? undefined : pack.t('drawer.label')"
        :aria-labelledby="title || $slots.title ? id : undefined"
        :lang="pack.locale"
        :data-at-theme="config.colorScheme"
        :class="['at-drawer', 'at-drawer--' + placement]"
        :style="
          placement === 'top' || placement === 'bottom'
            ? { ...themeStyle(config), height: cssLength(height) }
            : { ...themeStyle(config), width: cssLength(width) }
        "
        v-bind="$attrs"
      >
        <header class="at-drawer__header">
          <h2 :id="id">
            <slot name="title">{{ title }}</slot>
          </h2>
          <button type="button" :aria-label="pack.t('drawer.close')" @click="close">×</button>
        </header>
        <div class="at-drawer__body"><slot /></div>
      </div>
    </div>
  </Teleport>
</template>
