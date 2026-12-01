<script setup lang="ts">
import './styles/theme.css';
import './styles/config-provider.css';
import { computed, provide } from 'vue';
import { configKey, useConfigRef, themeStyle, type ConfigProviderProps, type UIConfig } from './config';
import { localeKey, mergeMessages, resolveLocale } from './locale';

const props = defineProps<ConfigProviderProps>();
const parent = useConfigRef();
const config = computed<UIConfig>(() => {
  const inherited = parent.value;
  const locales = { ...inherited.locales, ...props.locales };
  const base = props.locale === undefined ? inherited.localePack : resolveLocale(props.locale, locales);
  const localePack = { ...base, messages: mergeMessages(base.messages, props.messages) };
  return {
    prefixCls: props.prefixCls ?? inherited.prefixCls,
    size: props.size ?? inherited.size,
    direction: props.direction ?? inherited.direction,
    colorScheme: props.colorScheme ?? inherited.colorScheme,
    theme: { ...inherited.theme, ...props.theme },
    locale: localePack.locale,
    localePack,
    locales,
  };
});
provide(configKey, config);
provide(
  localeKey,
  computed(() => config.value.localePack),
);
</script>

<template>
  <div
    :class="`${config.prefixCls}-config`"
    :data-at-theme="config.colorScheme"
    :dir="config.direction"
    :lang="config.locale"
    :data-size="config.size"
    :style="themeStyle(config)"
  >
    <slot />
  </div>
</template>
