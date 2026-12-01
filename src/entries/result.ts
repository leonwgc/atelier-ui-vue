import Result from '../Result.vue';
export { Result };
export type ResultProps = InstanceType<typeof Result>['$props'];
export type ResultStatus = NonNullable<ResultProps['status']>;
