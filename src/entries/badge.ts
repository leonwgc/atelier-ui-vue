import Badge from '../Badge.vue';
export { Badge };
export type BadgeProps = InstanceType<typeof Badge>['$props'];
export type BadgeStatus = NonNullable<BadgeProps['status']>;
