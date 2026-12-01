<script setup lang="ts">
import './styles/theme.css';
import './styles/modal.css';
import { ref } from 'vue';
import Button from './Button.vue';
import { useConfig, themeStyle } from './config';
import { useLocale } from './locale';
import { cssLength } from './internal/layout';
import { overlayId, useClient, useDialog } from './internal/overlayLifecycle';
const props = withDefaults(
  defineProps<{
    open: boolean;
    title?: string;
    description?: string;
    okText?: string;
    cancelText?: string;
    confirmLoading?: boolean;
    footer?: string | null;
    maskClosable?: boolean;
    closeOnEscape?: boolean;
    width?: number | string;
  }>(),
  { maskClosable: true, closeOnEscape: true, width: 520 },
);
const emit = defineEmits<{ (e: 'update:open', value: boolean): void; (e: 'close' | 'ok'): void }>();
const config = useConfig();
const pack = useLocale();
const mounted = useClient();
const panel = ref<HTMLElement | null>(null);
const titleId = overlayId();
function close() {
  emit('update:open', false);
  emit('close');
}
useDialog(panel, () => props.closeOnEscape, close);
</script>

<template>
  <Teleport v-if="mounted && open" to="body">
    <div
      class="at-modal-mask"
      :data-at-theme="config.colorScheme"
      :style="themeStyle(config)"
      @mousedown.self="maskClosable && close()"
    >
      <div
        ref="panel"
        class="at-modal"
        role="dialog"
        aria-modal="true"
        :lang="pack.locale"
        :data-at-theme="config.colorScheme"
        :aria-labelledby="title || $slots.title ? titleId : undefined"
        tabindex="-1"
        :style="{ ...themeStyle(config), width: cssLength(width) }"
        v-bind="$attrs"
      >
        <div class="at-modal__header">
          <div>
            <h2 :id="titleId" class="at-modal__title">
              <slot name="title">{{ title }}</slot>
            </h2>
            <p v-if="description || $slots.description" class="at-modal__description">
              <slot name="description">{{ description }}</slot>
            </p>
          </div>
          <button type="button" class="at-modal__close" :aria-label="pack.t('common.close')" @click="close">
            ×
          </button>
        </div>
        <div class="at-modal__body"><slot /></div>
        <div v-if="footer !== null" class="at-modal__footer">
          <slot name="footer">
            <template v-if="footer !== undefined">{{ footer }}</template>
            <template v-else>
              <Button @click="close">{{ cancelText ?? pack.t('common.cancel') }}</Button>
              <Button variant="primary" :loading="confirmLoading" @click="emit('ok')">{{
                okText ?? pack.t('common.ok')
              }}</Button>
            </template>
          </slot>
        </div>
      </div>
    </div>
  </Teleport>
</template>
