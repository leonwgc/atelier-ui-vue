import Base from '../Cascader.vue';
export { Base as Cascader };
export type CascaderProps = InstanceType<typeof Base>['$props'];
export type { CascaderOption } from '../internal/select-types';
export type CascaderMultipleProps = CascaderProps & {
  multiple: true;
  modelValue?: string[][];
  defaultValue?: string[][];
};
