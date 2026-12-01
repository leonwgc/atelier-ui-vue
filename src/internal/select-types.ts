export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
  description?: string;
  icon?: string;
}
export interface SelectOptionGroup {
  label: string;
  options: SelectOption[];
}
export type SelectValue = string | string[];
export interface AutoCompleteOption {
  value: string;
  label?: string;
  description?: string;
  disabled?: boolean;
}
export type AutoCompleteOptionInput = string | AutoCompleteOption;
export interface MentionOption extends AutoCompleteOption {
  avatar?: string;
}
export type MentionOptionInput = string | MentionOption;
export interface CascaderOption {
  label: string;
  value: string;
  disabled?: boolean;
  children?: CascaderOption[];
  isLeaf?: boolean;
}
export interface TreeSelectNode {
  label: string;
  value: string;
  children?: TreeSelectNode[];
  disabled?: boolean;
  selectable?: boolean;
  icon?: string;
}
export type TreeSelectValue = string | string[];
