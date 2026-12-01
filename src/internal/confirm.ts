import { createApp } from 'vue';
import ConfirmDialog from './ConfirmDialog.vue';
import type { ConfirmOptions } from './overlayTypes';
import { useConfig } from '../config';
import { useLocale } from '../locale';
export function confirm(options: ConfirmOptions) {
  if (typeof document === 'undefined') return { destroy() {} };
  const host = document.createElement('div');
  document.body.appendChild(host);
  let destroyed = false;
  const app = createApp(ConfirmDialog, { options, destroy });
  function destroy() {
    if (destroyed) return;
    destroyed = true;
    app.unmount();
    host.remove();
  }
  app.mount(host);
  return { destroy };
}
export function useModal() {
  const config = useConfig();
  const pack = useLocale();
  return {
    confirm: (options: ConfirmOptions) =>
      confirm({
        ...options,
        locale: options.locale ?? pack,
        colorScheme: options.colorScheme ?? config.colorScheme,
      }),
  };
}
