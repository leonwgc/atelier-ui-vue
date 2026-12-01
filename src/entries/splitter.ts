import SplitterBase from '../Splitter.vue';
import SplitterPanel from '../SplitterPanel.vue';
export const Splitter: typeof SplitterBase & { Panel: typeof SplitterPanel } = Object.assign(SplitterBase, {
  Panel: SplitterPanel,
});
export { SplitterPanel };
export type { SplitterProps } from '../Splitter.vue';
export type { SplitterPanelProps } from '../SplitterPanel.vue';
