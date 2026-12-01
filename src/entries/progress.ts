import Progress from '../Progress.vue';
export { Progress };
export type ProgressProps = InstanceType<typeof Progress>['$props'];
export type ProgressStatus = NonNullable<ProgressProps['status']>;
