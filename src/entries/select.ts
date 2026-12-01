import Base from '../Select.vue';
export { Base as Select };
export type SelectProps = InstanceType<typeof Base>['$props'];
export type { SelectOption, SelectOptionGroup, SelectValue } from '../internal/select-types';
