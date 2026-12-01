import React, { useState, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Modal } from 'atelier-reference/Modal';
import { Drawer } from 'atelier-reference/Drawer';
import { Tooltip } from 'atelier-reference/Tooltip';
import { Dropdown } from 'atelier-reference/Dropdown';
import { Popover } from 'atelier-reference/Popover';
import { Popconfirm } from 'atelier-reference/Popconfirm';
import { Message } from 'atelier-reference/Message';
import { Notification } from 'atelier-reference/Notification';
import { Tour } from 'atelier-reference/Tour';
import { FloatButton, FloatButtonGroup, BackTop } from 'atelier-reference/FloatButton';
import { Affix } from 'atelier-reference/Affix';
import { Typography, Title, Text, Paragraph, Link } from 'atelier-reference/Typography';
import { Flex } from 'atelier-reference/Flex';
import { Space } from 'atelier-reference/Space';
import { Layout, LayoutContent, LayoutSider, LayoutFooter, LayoutHeader } from 'atelier-reference/Layout';
import { Grid, GridCol } from 'atelier-reference/Grid';
import { App } from 'atelier-reference/App';
import { Button } from 'atelier-reference/Button';
import { ConfigProvider } from 'atelier-reference/ConfigProvider';
const q = new URLSearchParams(location.search),
  example = q.get('case'),
  theme = q.get('theme'),
  locale = q.get('locale') || 'en-US';
document.documentElement.lang = locale;
document.documentElement.dataset.atTheme = theme;
const items = [
    { key: 'a', label: 'Alpha' },
    { key: 'x', label: 'Disabled', disabled: true },
    { key: 'g', type: 'group', label: 'Group', children: [{ key: 'b', label: 'Beta', extra: 'B' }] },
  ],
  steps = [
    { title: 'First', description: 'Introduction' },
    { title: 'Last', description: 'Completion' },
  ];
function AppActions({ done }) {
  const api = App.useApp(),
    failed = useRef(false);
  return (
    <>
      <Button onClick={() => api.message.success('Saved', { duration: 0 })}>Message</Button>
      <Button onClick={() => api.notification.info({ title: 'News', description: 'Details', duration: 0 })}>
        Notification
      </Button>
      <Button
        onClick={() =>
          api.modal.confirm({
            title: 'Proceed?',
            content: 'Content',
            onOk: async () => {
              if (!failed.current) {
                failed.current = true;
                throw Error('Try again');
              }
              done('Confirmed');
            },
          })
        }
      >
        Confirm
      </Button>
    </>
  );
}
function Fixture() {
  const [opened, open] = useState(false),
    [result, done] = useState('Ready'),
    [value, setValue] = useState('Editable text'),
    retry = useRef(false),
    scroll = useRef(null),
    target = () => scroll.current;
  const confirm = async () => {
    if (!retry.current) {
      retry.current = true;
      throw Error('Failed');
    }
    done('Confirmed');
  };
  let node;
  switch (example) {
    case 'Modal':
      node = (
        <>
          <Button onClick={() => open(true)}>Open</Button>
          <Modal
            open={opened}
            onClose={() => open(false)}
            title="Preferences"
            description="Choose an action"
            onOk={() => {
              done('OK');
              open(false);
            }}
          >
            <input aria-label="Name" placeholder="Name" />
          </Modal>
        </>
      );
      break;
    case 'Drawer':
      node = (
        <>
          <Button onClick={() => open(true)}>Open</Button>
          <Drawer open={opened} onClose={() => open(false)} title="Options" width="330px">
            <Button onClick={() => done('Action')}>Action</Button>
          </Drawer>
        </>
      );
      break;
    case 'Tooltip':
      node = <Tooltip title="Help text">Target</Tooltip>;
      break;
    case 'Dropdown':
      node = (
        <Dropdown items={items} onSelect={(key) => done(key)}>
          <Button>Open</Button>
        </Dropdown>
      );
      break;
    case 'Popover':
      node = (
        <Popover title="Details" content="Floating content" trigger={['click', 'hover']}>
          <Button>Open</Button>
        </Popover>
      );
      break;
    case 'Popconfirm':
      node = (
        <Popconfirm title="Delete file?" description="Confirm action" onConfirm={confirm} okType="danger">
          <Button>Open</Button>
        </Popconfirm>
      );
      break;
    case 'Message':
      node = <Message content="Error message" type="error" duration={0} onClose={() => done('Closed')} />;
      break;
    case 'Notification':
      node = result !== 'Closed' && (
        <Notification
          title="News"
          description="Details"
          type="success"
          placement="bottom-left"
          onClose={() => done('Closed')}
        />
      );
      break;
    case 'Tour':
      node = (
        <>
          <Button onClick={() => open(true)}>Open</Button>
          <Tour open={opened} onClose={() => open(false)} steps={steps} onFinish={() => done('Finished')} />
        </>
      );
      break;
    case 'FloatButton':
      node = (
        <>
          <FloatButton
            inline
            type="primary"
            shape="square"
            description="Help"
            icon="?"
            badge={{ count: 123 }}
            tooltip="Help"
            onClick={() => done('Help')}
          />
          <FloatButtonGroup inline trigger="click" tooltip="Actions">
            <FloatButton tooltip="Child" onClick={() => done('Child')}>
              A
            </FloatButton>
          </FloatButtonGroup>
        </>
      );
      break;
    case 'Affix':
    case 'BackTop':
      node = (
        <div className="scroll" ref={scroll}>
          <div className="spacer" />
          {example === 'Affix' ? (
            <Affix offsetTop={4} target={target} onChange={(v) => done(v ? 'Fixed' : 'Ready')}>
              <div className="box">Pinned</div>
            </Affix>
          ) : (
            <BackTop target={target} visibilityHeight={40} duration={0} onClick={() => done('Top')} />
          )}
          <div className="end" />
        </div>
      );
      break;
    case 'Typography':
      node = (
        <Typography>
          <Title level={2}>Heading</Title>
          <Paragraph editable={{ onChange: setValue }} ellipsis={{ rows: 2, expandable: true }}>
            {value}
          </Paragraph>
          <Text strong code copyable type="success">
            Inline
          </Text>
          <Link href="#destination">Link</Link>
        </Typography>
      );
      break;
    case 'Flex':
      node = (
        <Flex vertical gap={8} align="stretch">
          <div className="box">A</div>
          <div className="box">B</div>
        </Flex>
      );
      break;
    case 'Space':
      node = (
        <Space separator="·" size={14} wrap>
          <Button>A</Button>
          <Button>B</Button>
          <Button>C</Button>
        </Space>
      );
      break;
    case 'Layout':
      node = (
        <Layout>
          <LayoutHeader>Header</LayoutHeader>
          <LayoutSider width={140}>Side</LayoutSider>
          <LayoutContent>Content</LayoutContent>
          <LayoutFooter>Footer</LayoutFooter>
        </Layout>
      );
      break;
    case 'Grid':
      node = (
        <Grid columns={{ xs: 2, md: 8 }} gap={8}>
          <GridCol span={{ xs: 1, md: 5 }}>
            <div className="box">Wide</div>
          </GridCol>
          <GridCol span={{ xs: 1, md: 3 }}>
            <div className="box">Small</div>
          </GridCol>
        </Grid>
      );
      break;
    case 'App':
      node = (
        <App>
          <AppActions done={done} />
        </App>
      );
      break;
  }
  return (
    <ConfigProvider colorScheme={theme} locale={locale}>
      <main id="stage">
        {node}
        <output>{result}</output>
      </main>
    </ConfigProvider>
  );
}
createRoot(document.getElementById('app')).render(<Fixture />);
