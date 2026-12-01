import type { InjectionKey } from 'vue';
import type { SplitterPanelProps } from '../SplitterPanel.vue';
export function pixels(value: number | string | undefined, total: number) {
  if (value == null) return undefined;
  if (typeof value === 'number') return value;
  return value.endsWith('%') ? (parseFloat(value) * total) / 100 : parseFloat(value);
}
export interface PanelConfig {
  id: string;
  el: HTMLElement;
  props: SplitterPanelProps;
}
export interface SplitState {
  register: (panel: PanelConfig) => () => void;
  index: (id: string) => number;
  size: (index: number) => number | undefined;
  next: (index: number) => SplitterPanelProps | undefined;
  collapsed: (index: number) => boolean;
  active: (index: number) => boolean;
  horizontal: () => boolean;
  total: () => number;
  toggle: (index: number, side: 'start' | 'end') => void;
  down: (index: number, e: PointerEvent) => void;
  key: (index: number, e: KeyboardEvent) => void;
}
export const splitKey: InjectionKey<SplitState> = Symbol('atelier-splitter');
