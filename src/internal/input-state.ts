import { computed, getCurrentInstance, shallowRef } from 'vue';

export function useInputModel<T>(read: () => T | undefined, initial: T, notify: (value: T) => void) {
  const local = shallowRef<T>(initial);
  return computed<T>({
    get: () => {
      const value = read();
      return value === undefined ? local.value : value;
    },
    set: (next: T) => {
      if (read() === undefined) local.value = next;
      notify(next);
    },
  });
}

export function useFieldId(prefix: string, read: () => string | undefined) {
  const fallback = 'at-' + prefix + '-' + getCurrentInstance()?.uid;
  return computed(() => read() ?? fallback);
}

export function fieldAttrs(attrs: Record<string, unknown>) {
  const { class: rootClass, ...control } = attrs;
  return control;
}

export function nextEnabled<T>(options: T[], active: number, key: string, disabled: (item: T) => boolean) {
  const enabled = options.map((item, index) => (disabled(item) ? -1 : index)).filter((i) => i >= 0);
  if (!enabled.length) return -1;
  const at = enabled.indexOf(active);
  if (key === 'Home' || (at < 0 && key === 'ArrowDown')) return enabled[0];
  if (key === 'End' || at < 0) return enabled[enabled.length - 1];
  return enabled[(at + (key === 'ArrowUp' ? -1 : 1) + enabled.length) % enabled.length];
}

export type FieldSize = 'sm' | 'md' | 'lg';
export interface FieldProps {
  id?: string;
  label?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
}
export type PopupPlacement =
  | 'bottom'
  | 'top'
  | 'left'
  | 'right'
  | `${'bottom' | 'top' | 'left' | 'right'}-${'start' | 'end'}`;
export interface PopupFieldProps extends FieldProps {
  size?: FieldSize;
  status?: 'error' | 'warning';
  open?: boolean;
  defaultOpen?: boolean;
  placement?: PopupPlacement;
  popupClassName?: string;
  popupStyle?: import('vue').CSSProperties;
  placeholder?: string;
  allowClear?: boolean;
}

export interface TextInputProps extends FieldProps {
  modelValue?: string | number;
  defaultValue?: string | number;
  size?: FieldSize;
  prefix?: string;
  suffix?: string;
  clearable?: boolean;
  showCount?: boolean;
  variant?: 'outlined' | 'filled' | 'borderless' | 'underlined';
  maxLength?: number | string;
  maxlength?: number | string;
}
