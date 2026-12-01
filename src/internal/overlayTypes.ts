import type { CSSProperties, Ref, Component } from 'vue';
import type { LocaleInput } from '../locale/index';
import type { PopupPlacement } from './popupPosition';

export type OverlayTrigger = 'click' | 'hover' | 'focus' | 'contextMenu';
export interface OverlayProps {
  trigger?: OverlayTrigger | OverlayTrigger[];
  placement?: PopupPlacement;
  open?: boolean;
  defaultOpen?: boolean;
  mouseEnterDelay?: number;
  mouseLeaveDelay?: number;
  disabled?: boolean;
  overlayClassName?: string;
  overlayStyle?: CSSProperties;
}
export type FeedbackContent = string | number | Component | null;
export interface DropdownItem {
  key: string;
  label?: FeedbackContent;
  icon?: FeedbackContent;
  extra?: FeedbackContent;
  disabled?: boolean;
  danger?: boolean;
  type?: 'item' | 'divider' | 'group';
  children?: DropdownItem[];
  onClick?: (item: DropdownItem) => void;
}
export interface TourStep {
  title: FeedbackContent;
  description?: FeedbackContent;
  cover?: FeedbackContent;
  target?: TourTarget;
  placement?: PopupPlacement;
  mask?: boolean;
  nextButtonProps?: { children?: FeedbackContent; onClick?: () => void };
  prevButtonProps?: { children?: FeedbackContent; onClick?: () => void };
}
export type TourTarget =
  | HTMLElement
  | null
  | undefined
  | (() => HTMLElement | null | undefined)
  | Ref<HTMLElement | null | undefined>;
export type MessageType = 'success' | 'info' | 'warning' | 'error';
export type NotificationPlacement = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
export interface MessageOptions {
  colorScheme?: 'light' | 'dark';
  locale?: LocaleInput;
  duration?: number;
  onClose?: () => void;
}
export interface NotificationOptions extends MessageOptions {
  title: FeedbackContent;
  description?: FeedbackContent;
  type?: MessageType;
  placement?: NotificationPlacement;
}
export interface ConfirmOptions {
  colorScheme?: 'light' | 'dark';
  locale?: LocaleInput;
  title: FeedbackContent;
  content?: FeedbackContent;
  okText?: string;
  cancelText?: string;
  danger?: boolean;
  onOk?: () => void | Promise<void>;
  onCancel?: () => void;
}
