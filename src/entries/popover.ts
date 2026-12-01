import Popover from '../Popover.vue';
export { Popover };
export type PopoverProps = InstanceType<typeof Popover>['$props'];
export type { OverlayTrigger as PopoverTrigger } from '../internal/overlayTypes';
export type {
  PopupPlacement as FloatingPlacement,
  PopupPlacement as PopoverPlacement,
} from '../internal/popupPosition';
