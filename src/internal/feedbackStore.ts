import { createApp, shallowRef, type App, type ShallowRef } from 'vue';
import type { MessageOptions, MessageType, NotificationOptions, FeedbackContent } from './overlayTypes';
import { useConfig } from '../config';
import { useLocale } from '../locale';
import FeedbackHost from './FeedbackHost.vue';

type MessageEntry = MessageOptions & {
  kind: 'message';
  content: FeedbackContent;
  type: MessageType;
  id: number;
};
type NotificationEntry = NotificationOptions & { kind: 'notification'; id: number; type: MessageType };
type FeedbackEntry = MessageEntry | NotificationEntry;
export const feedbackEntries: ShallowRef<FeedbackEntry[]> = shallowRef([]);
const timers = new Map<number, ReturnType<typeof setTimeout>>();
let sequence = 0;
let host: { app: App; node: HTMLElement } | undefined;

function ensureHost() {
  if (host || typeof document === 'undefined') return;
  const node = document.createElement('div');
  node.dataset.atFeedbackHost = '';
  document.body.appendChild(node);
  const app = createApp(FeedbackHost);
  host = { node, app };
  app.mount(node);
}
export function closeEntry(id: number) {
  const entry = feedbackEntries.value.find((item) => item.id === id);
  if (!entry) return;
  clearTimeout(timers.get(id));
  timers.delete(id);
  feedbackEntries.value = feedbackEntries.value.filter((item) => item !== entry);
  try {
    entry.onClose?.();
  } finally {
    if (!feedbackEntries.value.length && host) {
      host.app.unmount();
      host.node.remove();
      host = undefined;
    }
  }
}
function add(entry: FeedbackEntry) {
  if (typeof document !== 'undefined') {
    feedbackEntries.value = [...feedbackEntries.value, entry];
    ensureHost();
    if (entry.duration && entry.duration > 0)
      timers.set(
        entry.id,
        setTimeout(() => closeEntry(entry.id), entry.duration),
      );
  }
  return { close: () => closeEntry(entry.id) };
}
function messageApi(defaults: () => MessageOptions) {
  const withType =
    (type: MessageType) =>
    (content: FeedbackContent, options: MessageOptions = {}) => {
      const base = defaults();
      return add({
        ...base,
        ...options,
        duration: options.duration ?? base.duration ?? 4000,
        type,
        content,
        id: ++sequence,
        kind: 'message',
      });
    };
  return {
    open: withType('info'),
    info: withType('info'),
    success: withType('success'),
    warning: withType('warning'),
    error: withType('error'),
    destroy: () =>
      feedbackEntries.value
        .filter((entry) => entry.kind === 'message')
        .forEach((entry) => closeEntry(entry.id)),
  };
}
function notificationApi(defaults: () => Partial<NotificationOptions>) {
  const open = (options: NotificationOptions) => {
    const base = defaults();
    return add({
      ...base,
      ...options,
      placement: options.placement ?? base.placement ?? 'top-right',
      duration: options.duration ?? base.duration ?? 4500,
      type: options.type ?? 'info',
      id: ++sequence,
      kind: 'notification',
    });
  };
  const withType = (type: MessageType) => (options: NotificationOptions) => open({ ...options, type });
  return {
    open,
    info: withType('info'),
    success: withType('success'),
    warning: withType('warning'),
    error: withType('error'),
    destroy: () =>
      feedbackEntries.value
        .filter((entry) => entry.kind === 'notification')
        .forEach((entry) => closeEntry(entry.id)),
  };
}
export const message = messageApi(() => ({}));
export const notification = notificationApi(() => ({}));
export function useMessage(defaults?: Pick<MessageOptions, 'duration'>) {
  const config = useConfig();
  const locale = useLocale();
  return messageApi(() => ({ ...defaults, colorScheme: config.colorScheme, locale }));
}
export function useNotification(defaults?: Pick<NotificationOptions, 'duration' | 'placement'>) {
  const config = useConfig();
  const locale = useLocale();
  return notificationApi(() => ({ ...defaults, colorScheme: config.colorScheme, locale }));
}
