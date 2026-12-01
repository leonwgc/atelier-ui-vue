import Base from '../ColorPicker.vue';
import GradientPicker from '../GradientPicker.vue';
export const ColorPicker: typeof Base & { Gradient: typeof GradientPicker } = Object.assign(Base, {
  Gradient: GradientPicker,
});
export type ColorPickerProps = InstanceType<typeof Base>['$props'];
export type GradientPickerProps = InstanceType<typeof GradientPicker>['$props'];
export { parseColor, toHex, hsvToRgb, rgbToHsv } from '../internal/color';
export type { HSVA, RGBA, ColorValue, ColorFormat, GradientColor } from '../internal/color';
