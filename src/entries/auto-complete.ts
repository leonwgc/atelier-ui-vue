import Base from '../AutoComplete.vue';
export { Base as AutoComplete };
export type AutoCompleteProps = InstanceType<typeof Base>['$props'];
export type { AutoCompleteOption, AutoCompleteOptionInput } from '../internal/select-types';
