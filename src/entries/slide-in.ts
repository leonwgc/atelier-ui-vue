import SlideIn from '../SlideIn.vue';
export { SlideIn };
export type SlideInProps = InstanceType<typeof SlideIn>['$props'];
export type SlideInDirection = NonNullable<SlideInProps['direction']>;
