import type { InjectionKey } from 'vue';
export type TransitionStatus = 'entering' | 'entered' | 'exiting' | 'exited';
export type TransitionAnimation = 'fade' | 'slide-up' | 'collapse' | 'none';
export type TransitionClassNames = string | Partial<Record<TransitionStatus, string>>;
export const groupKey: InjectionKey<boolean> = Symbol('atelier-transition-group');
export const groupLeaves = new WeakMap<Element, (done: () => void) => void>();
