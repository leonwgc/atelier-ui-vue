import Alert from '../Alert.vue';
export { Alert };
export type AlertProps = InstanceType<typeof Alert>['$props'];
export type AlertVariant = NonNullable<AlertProps['variant']>;
