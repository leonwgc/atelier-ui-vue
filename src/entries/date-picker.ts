import Base from '../DatePicker.vue';
import DateRangePicker from '../DateRangePicker.vue';
import MultipleDatePicker from '../MultipleDatePicker.vue';
export const DatePicker: typeof Base & {
  RangePicker: typeof DateRangePicker;
  MultiplePicker: typeof MultipleDatePicker;
} = Object.assign(Base, {
  RangePicker: DateRangePicker,
  MultiplePicker: MultipleDatePicker,
});
export type DatePickerProps = InstanceType<typeof Base>['$props'];
export type DateRangePickerProps = InstanceType<typeof DateRangePicker>['$props'];
export type MultipleDatePickerProps = InstanceType<typeof MultipleDatePicker>['$props'];
export type DateRange = [start: string, end: string];
