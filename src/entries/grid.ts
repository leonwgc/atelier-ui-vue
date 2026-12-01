import Root from '../Grid.vue';
import GridCol from '../GridCol.vue';

export const Grid: typeof Root & { Col: typeof GridCol } = Object.assign(Root, { Col: GridCol });
export type GridProps = InstanceType<typeof Root>['$props'];
export { GridCol };
export type GridColProps = InstanceType<typeof GridCol>['$props'];
export type { GridSize } from '../internal/layout';
