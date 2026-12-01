import Message from '../Message.vue';
export { Message };
export type MessageProps = InstanceType<typeof Message>['$props'];
export { message, useMessage } from '../internal/feedbackStore';
export type { MessageOptions, MessageType } from '../internal/overlayTypes';
