import Notification from '../Notification.vue';
export { Notification };
export type NotificationProps = InstanceType<typeof Notification>['$props'];
export { notification, useNotification } from '../internal/feedbackStore';
export type { NotificationOptions, NotificationPlacement } from '../internal/overlayTypes';
