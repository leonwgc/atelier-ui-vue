import Tour from '../Tour.vue';
export { Tour };
export type TourProps = InstanceType<typeof Tour>['$props'];
export type { TourTarget, TourStep } from '../internal/overlayTypes';
