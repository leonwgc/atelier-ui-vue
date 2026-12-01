import Base from '../Checkbox.vue';
import CheckboxGroup from '../CheckboxGroup.vue';
export const Checkbox: typeof Base & { Group: typeof CheckboxGroup } = Object.assign(Base, {
  Group: CheckboxGroup,
});
export { CheckboxGroup };
export type CheckboxProps = InstanceType<typeof Base>['$props'];
export type CheckboxGroupProps = InstanceType<typeof CheckboxGroup>['$props'];
export type { ChoiceOption as CheckboxOption } from '../internal/choice';
