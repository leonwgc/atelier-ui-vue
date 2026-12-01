import Root from '../App.vue';

import { useApp } from '../internal/appContext';
export const App: typeof Root & { useApp: typeof useApp } = Object.assign(Root, { useApp });
export type AppProps = InstanceType<typeof Root>['$props'];
export { useApp };
