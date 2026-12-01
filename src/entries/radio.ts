import Base from '../Radio.vue';
import RadioGroup from '../RadioGroup.vue';
export const Radio: typeof Base & { Group: typeof RadioGroup } = Object.assign(Base, { Group: RadioGroup });
export { RadioGroup };
export type RadioProps = InstanceType<typeof Base>['$props'];
export type RadioGroupProps = InstanceType<typeof RadioGroup>['$props'];
export type { ChoiceOption as RadioOption } from '../internal/choice';
