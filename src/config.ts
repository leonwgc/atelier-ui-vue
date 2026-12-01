import { computed, inject, reactive, type InjectionKey, type ComputedRef } from 'vue';
import {
  locales as builtinLocales,
  zhCN,
  type Locale,
  type LocaleInput,
  type LocaleOverrides,
} from './locale/index';
export type ColorScheme = 'light' | 'dark';
export type ConfigSize = 'small' | 'middle' | 'large';
export type ConfigLocale = string;
export interface ThemeTokens {
  primaryColor?: string;
  borderRadius?: string;
  colorBgContainer?: string;
  colorText?: string;
  colorBorder?: string;
}
export interface UIConfig {
  colorScheme?: ColorScheme;
  prefixCls: string;
  direction: 'ltr' | 'rtl';
  size: ConfigSize;
  locale: ConfigLocale;
  localePack: Locale;
  locales: Readonly<Record<string, Locale>>;
  theme: ThemeTokens;
}

const defaultUIConfig: UIConfig = {
  prefixCls: 'at',
  direction: 'ltr',
  size: 'middle',
  locale: 'zh-CN',
  localePack: zhCN,
  locales: builtinLocales,
  theme: {},
};
export interface ConfigProviderProps {
  colorScheme?: ColorScheme;

  prefixCls?: string;
  direction?: UIConfig['direction'];
  size?: ConfigSize;
  locale?: LocaleInput;
  locales?: Readonly<Record<string, Locale>>;
  messages?: LocaleOverrides;
  theme?: ThemeTokens;
}

export const configKey: InjectionKey<ComputedRef<UIConfig>> = Symbol('atelier-config');
export function useConfigRef() {
  return inject(
    configKey,
    computed(() => defaultUIConfig),
  );
}
export function useConfig() {
  const config = useConfigRef();
  return reactive({
    colorScheme: computed(() => config.value.colorScheme),
    prefixCls: computed(() => config.value.prefixCls),
    size: computed(() => config.value.size),
    direction: computed(() => config.value.direction),
    locale: computed(() => config.value.locale),
    localePack: computed(() => config.value.localePack),
    locales: computed(() => config.value.locales),
    theme: computed(() => config.value.theme),
  });
}
export function themeStyle({ size, theme }: UIConfig) {
  const sizeHeight = size === 'small' ? '32px' : size === 'large' ? '48px' : '40px';
  const style: Record<string, string> = { '--at-control-height': sizeHeight };
  if (theme.primaryColor) {
    style['--at-color-primary'] = theme.primaryColor;
    style['--at-color-primary-hover'] = `color-mix(in srgb, ${theme.primaryColor} 88%, black)`;
    style['--at-color-primary-soft'] = `color-mix(in srgb, ${theme.primaryColor} 10%, white)`;
  }
  if (theme.borderRadius) style['--at-radius-md'] = theme.borderRadius;
  if (theme.colorBgContainer) style['--at-color-surface'] = theme.colorBgContainer;
  if (theme.colorText) style['--at-color-text'] = theme.colorText;
  if (theme.colorBorder) style['--at-color-border'] = theme.colorBorder;
  return style;
}
