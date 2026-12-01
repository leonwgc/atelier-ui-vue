import Root from '../FloatButton.vue';
import FloatButtonGroup from '../FloatButtonGroup.vue';
import BackTop from '../BackTop.vue';

export const FloatButton: typeof Root & { Group: typeof FloatButtonGroup; BackTop: typeof BackTop } =
  Object.assign(Root, { Group: FloatButtonGroup, BackTop });
export type FloatButtonProps = InstanceType<typeof Root>['$props'];
export { FloatButtonGroup, BackTop };
export type BackTopProps = InstanceType<typeof BackTop>['$props'];
export type FloatButtonGroupProps = InstanceType<typeof FloatButtonGroup>['$props'];
export type { FloatButtonShape, FloatButtonType } from '../internal/layout';
