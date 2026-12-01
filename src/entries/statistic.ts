import StatisticBase from '../Statistic.vue';
import Countdown from '../Countdown.vue';
export const Statistic: typeof StatisticBase & { Countdown: typeof Countdown } = Object.assign(
  StatisticBase,
  { Countdown },
);
export { Countdown };
export { formatStatistic, formatCountdown } from '../Statistic.vue';
export type { StatisticProps } from '../Statistic.vue';
export type { CountdownProps } from '../Countdown.vue';
