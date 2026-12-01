import Base from '../TimePicker.vue';
import TimeRangePicker from '../TimeRangePicker.vue';
export const TimePicker: typeof Base & { RangePicker: typeof TimeRangePicker } = Object.assign(Base, {
  RangePicker: TimeRangePicker,
});
export type TimePickerProps = InstanceType<typeof Base>['$props'];
export type TimeRangePickerProps = InstanceType<typeof TimeRangePicker>['$props'];
export { parseTime, formatTime } from '../internal/time';
export type { TimeParts, TimeFormat, TimeRange } from '../internal/time';
