import Root from '../Modal.vue';

import { confirm } from '../internal/confirm';
export const Modal: typeof Root & { confirm: typeof confirm } = Object.assign(Root, { confirm });
export type ModalProps = InstanceType<typeof Root>['$props'];
export { useModal } from '../internal/confirm';
export type { ConfirmOptions } from '../internal/overlayTypes';
