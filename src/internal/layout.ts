import type { CSSProperties, InjectionKey, Ref } from 'vue';

export type GridSize = number | { xs?: number; sm?: number; md?: number; lg?: number };
export type FloatButtonShape = 'circle' | 'square';
export type FloatButtonType = 'default' | 'primary';
export const floatShapeKey: InjectionKey<Readonly<Ref<FloatButtonShape>>> = Symbol('AtelierFloatButtonGroup');

export const cssLength = (value: number | string) => (typeof value === 'number' ? value + 'px' : value);

export function gridSizes(
  name: 'columns' | 'span',
  size: GridSize,
  desktop: number,
  mobile: number,
): CSSProperties {
  const values = typeof size === 'number' ? { xs: mobile, sm: size } : size;
  const xs = values.xs ?? mobile;
  const sm = values.sm ?? (typeof size === 'object' && size.xs != null ? xs : desktop);
  const md = values.md ?? sm;
  return {
    [`--at-grid-${name}-xs`]: xs,
    [`--at-grid-${name}-sm`]: sm,
    [`--at-grid-${name}-md`]: md,
    [`--at-grid-${name}-lg`]: values.lg ?? md,
  };
}
