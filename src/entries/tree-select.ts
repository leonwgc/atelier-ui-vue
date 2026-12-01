import Base from '../TreeSelect.vue';
export { Base as TreeSelect };
export type TreeSelectProps = InstanceType<typeof Base>['$props'];
export type { TreeSelectNode, TreeSelectValue } from '../internal/select-types';
