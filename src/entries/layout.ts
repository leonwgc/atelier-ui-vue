import Root from '../Layout.vue';
import LayoutHeader from '../LayoutHeader.vue';
import LayoutSider from '../LayoutSider.vue';
import LayoutContent from '../LayoutContent.vue';
import LayoutFooter from '../LayoutFooter.vue';

export const Layout: typeof Root & {
  Header: typeof LayoutHeader;
  Sider: typeof LayoutSider;
  Content: typeof LayoutContent;
  Footer: typeof LayoutFooter;
} = Object.assign(Root, {
  Header: LayoutHeader,
  Sider: LayoutSider,
  Content: LayoutContent,
  Footer: LayoutFooter,
});
export type LayoutProps = InstanceType<typeof Root>['$props'];
export { LayoutHeader, LayoutSider, LayoutContent, LayoutFooter };
