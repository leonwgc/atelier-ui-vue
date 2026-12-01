export interface ChoiceOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface UploadRequest {
  file: File;
  signal: AbortSignal;
  onProgress: (percent: number) => void;
}
export type SliderValue = number | [number, number];
export type SliderMarks = Record<
  number,
  string | number | { label: string | number; style?: import('vue').CSSProperties }
>;
export interface TransferItem {
  key: string;
  title: string;
  description?: string;
  disabled?: boolean;
}
export type TransferDirection = 'left' | 'right';
export interface SegmentedOption<T extends string = string> {
  label: string;
  value: T;
  icon?: string;
  disabled?: boolean;
}
