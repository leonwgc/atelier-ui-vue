import Transition from '../Transition.vue';
export { Transition };
export type TransitionProps = InstanceType<typeof Transition>['$props'];
export type { TransitionAnimation, TransitionClassNames, TransitionStatus } from '../internal/transition';
export { TransitionGroup } from './transition-group';
export type { TransitionGroupProps } from './transition-group';
