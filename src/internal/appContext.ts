import { inject, type InjectionKey } from 'vue';
import type { useMessage, useNotification } from './feedbackStore';
import type { useModal } from './confirm';
interface AppApi {
  message: ReturnType<typeof useMessage>;
  notification: ReturnType<typeof useNotification>;
  modal: ReturnType<typeof useModal>;
}
export const appKey: InjectionKey<AppApi> = Symbol('AtelierApp');
export function useApp() {
  const api = inject(appKey);
  if (!api) throw new Error('App.useApp() requires an <App> ancestor.');
  return api;
}
