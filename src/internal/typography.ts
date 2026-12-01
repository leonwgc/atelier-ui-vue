import type { FeedbackContent } from './overlayTypes';

export type TextType = 'secondary' | 'success' | 'warning' | 'danger';
export interface CopyableConfig {
  text?: string;
  onCopy?: () => void;
  tooltips?: [string, string];
}
export interface EditableConfig {
  editing?: boolean;
  onStart?: () => void;
  onChange?: (value: string) => void;
  onCancel?: () => void;
  onEnd?: () => void;
  maxLength?: number;
}
export interface EllipsisConfig {
  rows?: number;
  expandable?: boolean;
  symbol?: FeedbackContent;
  onExpand?: () => void;
  tooltip?: boolean;
}
export interface TypographyBaseProps {
  type?: TextType;
  strong?: boolean;
  italic?: boolean;
  underline?: boolean;
  delete?: boolean;
  code?: boolean;
  mark?: boolean;
  keyboard?: boolean;
  disabled?: boolean;
  copyable?: boolean | CopyableConfig;
  editable?: boolean | EditableConfig;
  ellipsis?: boolean | EllipsisConfig;
}
export interface TitleProps extends TypographyBaseProps {
  level?: 1 | 2 | 3 | 4 | 5;
}
export interface LinkProps extends TypographyBaseProps {
  href?: string;
  target?: string;
  rel?: string;
}
export type TextProps = TypographyBaseProps;
export type ParagraphProps = TypographyBaseProps;
