import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import * as UI from 'atelier-reference';
import './frame.css';

function FormExample() {
  const form = UI.useForm({ defaultValues: { project: '' } });
  const [saved, setSaved] = useState('');
  return <UI.FormProvider control={form.control}><form onSubmit={form.handleSubmit(values => setSaved(values.project))}>
    <UI.Controller control={form.control} name="project" rules={{required:true}} render={({field,fieldState}) =>
      <UI.Input label="Project" value={field.value} onChange={e => field.onChange(e.target.value)} onBlur={field.onBlur} error={fieldState.error?.message} />} />
    <UI.Button type="submit" variant="primary">Save</UI.Button><output>{saved}</output>
  </form></UI.FormProvider>;
}
function LocaleExample() {
  const [locale,setLocale] = useState('zh-CN');
  return <><UI.Segmented value={locale} onChange={setLocale} options={[{label:'中文',value:'zh-CN'},{label:'English',value:'en-US'}]} />
    <UI.ConfigProvider locale={locale}><UI.Empty /></UI.ConfigProvider></>;
}
const examples = {
  Form:FormExample, Locale:LocaleExample,
  Button: (props) => (<UI.Button variant="primary" {...props}>Save</UI.Button>),
  Alert: (props) => (<UI.Alert variant="success" title="Saved" closable {...props}>Your changes are ready.</UI.Alert>),
  Tag: (props) => (<UI.Tag variant="primary" closable {...props}>Draft</UI.Tag>),
  Badge: (props) => (<UI.Badge count={12} {...props}><UI.Button>Inbox</UI.Button></UI.Badge>),
  Avatar: (props) => (<UI.Avatar name="Atelier" shape="square" {...props} />),
  Card: (props) => (<UI.Card title="Sketchbook" extra="01" hoverable {...props}>Notes and drawings</UI.Card>),
  Empty: (props) => (<UI.Empty {...props}><UI.Button>Refresh</UI.Button></UI.Empty>),
  Divider: (props) => (<UI.Divider dashed {...props}>Details</UI.Divider>),
  Progress: (props) => (<UI.Progress percent={64} {...props} />),
  Result: (props) => (<UI.Result status="success" title="Saved" subTitle="The draft is ready." {...props} />),
  Skeleton: (props) => (<UI.Skeleton active avatar paragraph={{"rows":2}} {...props} />),
  Spin: (props) => (<UI.Spin tip="Loading" {...props} />),
  ConfigProvider: (props) => (<UI.ConfigProvider colorScheme="dark" {...props}><UI.Button variant="primary">Save</UI.Button></UI.ConfigProvider>),
  App: () => (<UI.App><UI.Button>Open</UI.Button></UI.App>),
  Icon: (props) => (<UI.Icon name="search" title="Search" {...props} />),
  Typography: () => (<UI.Typography><UI.Title>Sketchbook</UI.Title><UI.Paragraph>Notes and drawings</UI.Paragraph><UI.Text>Draft</UI.Text><UI.Link href="#notes">Notes</UI.Link></UI.Typography>),
  Layout: () => (<UI.Layout><UI.LayoutHeader>Header</UI.LayoutHeader><UI.LayoutSider>Sidebar</UI.LayoutSider><UI.LayoutContent>Canvas</UI.LayoutContent><UI.LayoutFooter>Footer</UI.LayoutFooter></UI.Layout>),
  Flex: () => (<UI.Flex><UI.Button>Canvas</UI.Button><UI.Button>Paper</UI.Button></UI.Flex>),
  Space: () => (<UI.Space><UI.Button>Canvas</UI.Button><UI.Button>Paper</UI.Button></UI.Space>),
  Grid: () => (<UI.Grid><UI.GridCol>Canvas</UI.GridCol><UI.GridCol>Paper</UI.GridCol></UI.Grid>),
  Affix: () => (<UI.Affix offsetTop={12}><UI.Button>Save</UI.Button></UI.Affix>),
  FloatButton: () => (<UI.FloatButton description="Add" type="primary" />),
  FloatButtonGroup: () => (<UI.FloatButtonGroup inline><UI.FloatButton description="Edit" /><UI.FloatButton description="Save" /></UI.FloatButtonGroup>),
  BackTop: () => (<UI.BackTop visibilityHeight={0} />),
  ButtonLoading: (props) => (<UI.Button loading {...props}>Save</UI.Button>),
  Input: () => (<UI.Input label="Project" hint="Project name" placeholder="Untitled" defaultValue="Atelier" clearable showCount />),
  Textarea: () => (<UI.Textarea label="Notes" defaultValue="Draft" showCount />),
  InputSearch: () => (<UI.InputSearch defaultValue="Canvas" buttonLabel="Search" />),
  InputPassword: () => (<UI.InputPassword defaultValue="pencil" label="Password" />),
  InputNumber: () => (<UI.InputNumber label="Copies" step={2} min={0} max={20} defaultValue={4} />),
  InputOTP: () => (<UI.InputOTP length={4} defaultValue="12" />),
  Checkbox: () => (<UI.Checkbox indeterminate>Include sketches</UI.Checkbox>),
  Radio: () => (<UI.Radio defaultChecked>Canvas</UI.Radio>),
  CheckboxGroup: () => (<UI.CheckboxGroup options={[{"label":"Canvas","value":"canvas"},{"label":"Paper","value":"paper"},{"label":"Glass","value":"glass","disabled":true}]} defaultValue={["canvas"]} />),
  RadioGroup: () => (<UI.RadioGroup options={[{"label":"Canvas","value":"canvas"},{"label":"Paper","value":"paper"},{"label":"Glass","value":"glass","disabled":true}]} defaultValue="paper" />),
  Switch: () => (<UI.Switch defaultChecked checkedChildren="ON" unCheckedChildren="OFF" />),
  Select: () => (<UI.Select options={[{"label":"Canvas","value":"canvas"},{"label":"Paper","value":"paper"},{"label":"Glass","value":"glass","disabled":true}]} label="Material" searchable allowClear defaultValue="paper" />),
  AutoComplete: () => (<UI.AutoComplete options={[{"label":"Canvas","value":"canvas"},{"label":"Paper","value":"paper"},{"label":"Glass","value":"glass","disabled":true}]} label="Material" placeholder="Canvas" />),
  Cascader: () => (<UI.Cascader options={[{"label":"Material","value":"material","children":[{"label":"Canvas","value":"canvas"},{"label":"Paper","value":"paper"},{"label":"Glass","value":"glass","disabled":true}]}]} label="Material" />),
  TreeSelect: () => (<UI.TreeSelect treeData={[{"label":"Material","value":"material","children":[{"label":"Canvas","value":"canvas"},{"label":"Paper","value":"paper"},{"label":"Glass","value":"glass","disabled":true}]}]} label="Material" />),
  ColorPicker: () => (<UI.ColorPicker defaultValue="#685cf6" showText />),
  DatePicker: () => (<UI.DatePicker label="Delivery" defaultValue="2025-04-03" />),
  DateRangePicker: () => (<UI.DatePicker.RangePicker defaultValue={["2025-04-03","2025-04-08"]} />),
  MultipleDatePicker: () => (<UI.DatePicker.MultiplePicker defaultValue={["2025-04-03"]} />),
  TimePicker: () => (<UI.TimePicker defaultValue="09:30" label="Start" />),
  TimeRangePicker: () => (<UI.TimePicker.RangePicker defaultValue={["09:30","10:30"]} />),
  GradientPicker: () => (<UI.ColorPicker.Gradient />),
  Mentions: () => (<UI.Mentions options={["Alex","Sam"]} placeholder="@" />),
  Rate: () => (<UI.Rate defaultValue={3} allowHalf />),
  Segmented: () => (<UI.Segmented options={[{"label":"Canvas","value":"canvas"},{"label":"Paper","value":"paper"},{"label":"Glass","value":"glass","disabled":true}]} defaultValue="canvas" />),
  Slider: () => (<UI.Slider min={0} max={100} defaultValue={40} label="Opacity" showValue />),
  Transfer: () => (<UI.Transfer dataSource={[{"key":"a","title":"Canvas"},{"key":"b","title":"Paper"}]} defaultTargetKeys={["b"]} showSearch />),
  Upload: () => (<UI.Upload multiple />),
  Pagination: () => {
    const [page, setPage] = useState(1); const [pageSize, setPageSize] = useState(8);
    return <><UI.Pagination total={50} showSizeChanger current={page} pageSize={pageSize} onChange={(next, size) => { setPage(next); setPageSize(size); }} /></>;
  },
  Tree: (props) => (<UI.Tree treeData={[{"key":"materials","title":"Materials","children":[{"key":"paper","title":"Paper"},{"key":"canvas","title":"Canvas"}]}]} defaultExpandedKeys={["materials"]} checkable {...props} />),
  Menu: (props) => (<UI.Menu items={[{"key":"draft","label":"Draft"},{"key":"review","label":"Review"}]} defaultSelectedKey="draft" {...props} />),
  Anchor: () => (<UI.Anchor items={[{"href":"#draft","title":"Draft"},{"href":"#review","title":"Review"}]} affix={false} />),
  Breadcrumb: () => (<UI.Breadcrumb items={[{"title":"Library","href":"#library"},{"title":"Sketchbook"}]} />),
  Dropdown: () => (<UI.Dropdown items={[{"key":"draft","label":"Draft"},{"key":"review","label":"Review"}]} showArrow><UI.Button>Actions</UI.Button></UI.Dropdown>),
  Tabs: () => (<UI.Tabs items={[{"key":"one","title":"Draft","label":"Draft","children":"Prepare the draft."},{"key":"two","title":"Review","label":"Review","children":"Review the changes."}]} />),
  Collapse: () => (<UI.Collapse items={[{"key":"one","title":"Draft","label":"Draft","children":"Prepare the draft."},{"key":"two","title":"Review","label":"Review","children":"Review the changes."}]} />),
  Steps: (props) => (<UI.Steps current={1} items={[{"title":"Draft"},{"title":"Review"},{"title":"Publish"}]} {...props} />),
  Timeline: (props) => (<UI.Timeline items={[{"key":"one","content":"Draft saved","label":"09:30"},{"key":"two","content":"Review","label":"11:30"}]} {...props} />),
  Descriptions: (props) => (<UI.Descriptions items={[{"key":"name","label":"Name","children":"Canvas"},{"key":"stock","label":"Stock","children":"18"}]} title="Inventory" {...props} />),
  Calendar: (props) => (<UI.Calendar defaultValue={new Date(2025, 3, 3)} {...props} />),
  Carousel: (props) => (<UI.Carousel items={["Canvas","Paper"]} arrows {...props} />),
  List: (props) => (<UI.List dataSource={["Canvas","Paper"]} bordered renderItem={item => item} {...props} />),
  Listy: (props) => (<UI.Listy items={["Canvas","Paper","Glass"]} height={96} itemHeight={32} renderItem={item => item} {...props} />),
  Masonry: (props) => (<UI.Masonry items={["Canvas","Paper","Glass"]} columns={2} {...props} />),
  QRCode: (props) => (<UI.QRCode value="https://example.com/atelier" size={128} {...props} />),
  Statistic: (props) => (<UI.Statistic value={1234.5} title="Inventory" precision={2} trend="up" {...props} />),
  Countdown: () => (<UI.Countdown value={0} title="Remaining" />),
  Table: (props) => (<UI.Table columns={[{"key":"name","title":"Material","dataIndex":"name","sorter":true},{"key":"stock","title":"Stock","dataIndex":"stock"}]} dataSource={[{"id":"a","name":"Canvas","stock":18},{"id":"b","name":"Paper","stock":24}]} rowKey="id" {...props} />),
  Image: () => (<UI.Image src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%2296%22%3E%3Crect%20width%3D%22160%22%20height%3D%2296%22%20fill%3D%22%23eeeaff%22%2F%3E%3Ccircle%20cx%3D%2259%22%20cy%3D%2243%22%20r%3D%2226%22%20fill%3D%22%23685cf6%22%2F%3E%3Cpath%20d%3D%22M67%2076l27-53%2035%2053z%22%20fill%3D%22%232f9472%22%2F%3E%3C%2Fsvg%3E" alt="Atelier shapes" width={160} height={96} />),
  ImagePreviewGroup: () => (<UI.ImagePreviewGroup><UI.Image src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%2296%22%3E%3Crect%20width%3D%22160%22%20height%3D%2296%22%20fill%3D%22%23eeeaff%22%2F%3E%3Ccircle%20cx%3D%2259%22%20cy%3D%2243%22%20r%3D%2226%22%20fill%3D%22%23685cf6%22%2F%3E%3Cpath%20d%3D%22M67%2076l27-53%2035%2053z%22%20fill%3D%22%232f9472%22%2F%3E%3C%2Fsvg%3E" alt="Atelier shapes" width="160" height="96" /></UI.ImagePreviewGroup>),
  Splitter: () => (<UI.Splitter><UI.SplitterPanel>Canvas</UI.SplitterPanel><UI.SplitterPanel>Paper</UI.SplitterPanel></UI.Splitter>),
  Watermark: () => (<UI.Watermark content="Atelier"><div style={{height:128}}>Sketchbook</div></UI.Watermark>),
  Tooltip: () => (<UI.Tooltip title="Save draft"><UI.Button>Save</UI.Button></UI.Tooltip>),
  Popover: () => (<UI.Popover title="Sketchbook" content="Notes and drawings" trigger="click"><UI.Button>Details</UI.Button></UI.Popover>),
  Popconfirm: () => (<UI.Popconfirm title="Remove draft?" description="This will remove the selected draft."><UI.Button>Remove</UI.Button></UI.Popconfirm>),
  Message: () => (<UI.Message type="success" content="Saved" duration={0} />),
  Notification: () => (<UI.Notification title="Saved" description="Your draft is ready." type="success" />),
  Modal: () => {
    const [open, setOpen] = useState(false);
    return <><UI.Button onClick={() => setOpen(true)}>Open</UI.Button>
  <UI.Modal title="Sketchbook" open={open} onClose={() => setOpen(false)}>Notes and drawings</UI.Modal></>;
  },
  Drawer: () => {
    const [open, setOpen] = useState(false);
    return <><UI.Button onClick={() => setOpen(true)}>Open</UI.Button>
  <UI.Drawer title="Sketchbook" open={open} onClose={() => setOpen(false)}>Notes and drawings</UI.Drawer></>;
  },
  Tour: () => {
    const [open, setOpen] = useState(false);
    return <><UI.Button onClick={() => setOpen(true)}>Open</UI.Button>
  <UI.Tour steps={[{"title":"Sketchbook","description":"Start a new draft."},{"title":"Review","description":"Read your notes."}]} open={open} onClose={() => setOpen(false)} /></>;
  },
  AnimatedList: (props) => (<UI.AnimatedList items={["Canvas","Paper","Glass"]} {...props} />),
  BlurFade: (props) => (<UI.BlurFade {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.BlurFade>),
  BorderBeam: (props) => (<UI.BorderBeam {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.BorderBeam>),
  Confetti: (props) => (<UI.Confetti {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.Confetti>),
  Expand: (props) => (<UI.Expand open {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.Expand>),
  FadeIn: (props) => (<UI.FadeIn {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.FadeIn>),
  FlipCard: (props) => (<UI.FlipCard front="Canvas" back="Paper" {...props} />),
  FlipIn: (props) => (<UI.FlipIn {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.FlipIn>),
  Glow: (props) => (<UI.Glow {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.Glow>),
  HoverLift: (props) => (<UI.HoverLift {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.HoverLift>),
  Marquee: (props) => (<UI.Marquee {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.Marquee>),
  NumberTicker: (props) => (<UI.NumberTicker value={1234} decimals={2} prefix="$" {...props} />),
  Press: (props) => (<UI.Press {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.Press>),
  Pulse: (props) => (<UI.Pulse {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.Pulse>),
  ScaleIn: (props) => (<UI.ScaleIn {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.ScaleIn>),
  ScrollReveal: (props) => (<UI.ScrollReveal {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.ScrollReveal>),
  Shake: (props) => (<UI.Shake {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.Shake>),
  Shimmer: (props) => (<UI.Shimmer {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.Shimmer>),
  SlideIn: (props) => (<UI.SlideIn {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.SlideIn>),
  Stagger: (props) => (<UI.Stagger {...props}><span>Canvas</span><span>Paper</span></UI.Stagger>),
  Transition: (props) => (<UI.Transition {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.Transition>),
  TransitionGroup: () => {
    const [visible,setVisible] = useState(true);
    const [finished,setFinished] = useState(0);
    return <><UI.Button onClick={() => setVisible(!visible)}>{visible ? 'Remove' : 'Restore'}</UI.Button>
      <UI.TransitionGroup>{visible && <UI.Transition key="canvas" timeout={250} exit="Leaving canvas" onExited={() => setFinished(n=>n+1)}>Canvas</UI.Transition>}
        <UI.Transition key="paper">Paper</UI.Transition></UI.TransitionGroup><output>{finished}</output></>;
  },
  TypingAnimation: (props) => (<UI.TypingAnimation words={["Canvas","Paper"]} {...props} />),
  Wobble: (props) => (<UI.Wobble {...props}><UI.Tag variant="primary">Sketchbook</UI.Tag></UI.Wobble>),
  ListItem: () => (<UI.ListItem><UI.ListItemMeta title="Sketchbook" description="Notes and drawings" /></UI.ListItem>),
};
const query = new URLSearchParams(location.search);
const id = query.get('case');
const Example = examples[id];
function ExampleHost() {
  const [props,setProps] = useState({});
  useEffect(() => {
    const change = event => setProps(event.detail);
    window.addEventListener('atelier:fixture',change);
    return () => window.removeEventListener('atelier:fixture',change);
  },[]);
  return <Example {...props} />;
}
createRoot(document.getElementById('app')).render(
  <UI.ConfigProvider colorScheme={query.get('theme') || 'light'} locale={query.get('locale') || 'zh-CN'}>
    <section id="example"><ExampleHost /></section>
  </UI.ConfigProvider>,
);
