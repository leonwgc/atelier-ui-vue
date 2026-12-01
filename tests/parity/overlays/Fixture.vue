<script setup lang="ts">
import { ref } from 'vue';
import { Modal } from 'atelier-ui-vue/modal';
import { Drawer } from 'atelier-ui-vue/drawer';
import { Tooltip } from 'atelier-ui-vue/tooltip';
import { Dropdown } from 'atelier-ui-vue/dropdown';
import { Popover } from 'atelier-ui-vue/popover';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
import { Message } from 'atelier-ui-vue/message';
import { Notification } from 'atelier-ui-vue/notification';
import { Tour } from 'atelier-ui-vue/tour';
import { FloatButton, FloatButtonGroup, BackTop } from 'atelier-ui-vue/float-button';
import { Affix } from 'atelier-ui-vue/affix';
import { Typography, Title, Text, Paragraph, Link } from 'atelier-ui-vue/typography';
import { Flex } from 'atelier-ui-vue/flex';
import { Space } from 'atelier-ui-vue/space';
import { Layout, LayoutContent, LayoutSider, LayoutFooter, LayoutHeader } from 'atelier-ui-vue/layout';
import { Grid, GridCol } from 'atelier-ui-vue/grid';
import { App } from 'atelier-ui-vue/app';
import { Button } from 'atelier-ui-vue/button';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import AppActions from './AppActions.vue';
import Contracts from './Contracts.vue';
const q = new URLSearchParams(location.search);
const example = q.get('case');
const theme = q.get('theme') as 'light' | 'dark';
const locale = q.get('locale') || 'en-US';
document.documentElement.lang = locale;
document.documentElement.dataset.atTheme = theme;
const opened = ref(false),
  result = ref('Ready'),
  retry = ref(false),
  value = ref('Editable text'),
  scroll = ref();
const items = [
  { key: 'a', label: 'Alpha' },
  { key: 'x', label: 'Disabled', disabled: true },
  { key: 'g', type: 'group' as const, label: 'Group', children: [{ key: 'b', label: 'Beta', extra: 'B' }] },
];
const steps = [
  { title: 'First', description: 'Introduction' },
  { title: 'Last', description: 'Completion' },
];
const target = () => scroll.value;
const confirm = async () => {
  if (!retry.value) {
    retry.value = true;
    throw Error('Failed');
  }
  result.value = 'Confirmed';
};
</script>
<template>
  <ConfigProvider :color-scheme="theme" :locale="locale"
    ><main id="stage">
      <Contracts v-if="example === 'VueContracts'" />
      <template v-if="example === 'Modal'"
        ><Button @click="opened = true">Open</Button
        ><Modal
          v-model:open="opened"
          title="Preferences"
          description="Choose an action"
          @ok="
            result = 'OK';
            opened = false;
          "
          ><input aria-label="Name" placeholder="Name" /></Modal
      ></template>
      <template v-if="example === 'Drawer'"
        ><Button @click="opened = true">Open</Button
        ><Drawer v-model:open="opened" title="Options" width="330px"
          ><Button @click="result = 'Action'">Action</Button></Drawer
        ></template
      >
      <Tooltip v-if="example === 'Tooltip'" title="Help text">Target</Tooltip>
      <Dropdown v-if="example === 'Dropdown'" :items="items" @select="(key) => (result = key)"
        ><Button>Open</Button></Dropdown
      >
      <Popover
        v-if="example === 'Popover'"
        title="Details"
        content="Floating content"
        :trigger="['click', 'hover']"
        ><Button>Open</Button></Popover
      >
      <Popconfirm
        v-if="example === 'Popconfirm'"
        title="Delete file?"
        description="Confirm action"
        :on-confirm="confirm"
        ok-type="danger"
        ><Button>Open</Button></Popconfirm
      >
      <Message
        v-if="example === 'Message'"
        content="Error message"
        type="error"
        :duration="0"
        @close="result = 'Closed'"
      />
      <Notification
        v-if="example === 'Notification' && result !== 'Closed'"
        title="News"
        description="Details"
        type="success"
        placement="bottom-left"
        @close="result = 'Closed'"
      />
      <template v-if="example === 'Tour'"
        ><Button @click="opened = true">Open</Button
        ><Tour v-model:open="opened" :steps="steps" @finish="result = 'Finished'"
      /></template>
      <template v-if="example === 'FloatButton'"
        ><FloatButton
          inline
          type="primary"
          shape="square"
          description="Help"
          icon="?"
          :badge="{ count: 123 }"
          tooltip="Help"
          @click="result = 'Help'"
        /><FloatButtonGroup inline trigger="click" tooltip="Actions"
          ><FloatButton tooltip="Child" @click="result = 'Child'">A</FloatButton></FloatButtonGroup
        ></template
      >
      <div v-if="example === 'Affix' || example === 'BackTop'" class="scroll" ref="scroll">
        <div class="spacer"></div>
        <Affix
          v-if="example === 'Affix'"
          :offset-top="4"
          :target="target"
          @change="(v) => (result = v ? 'Fixed' : 'Ready')"
          ><div class="box">Pinned</div></Affix
        ><BackTop v-else :target="target" :visibility-height="40" :duration="0" @click="result = 'Top'" />
        <div class="end"></div>
      </div>
      <Typography v-if="example === 'Typography'"
        ><Title :level="2">Heading</Title
        ><Paragraph :editable="{ onChange: (v) => (value = v) }" :ellipsis="{ rows: 2, expandable: true }">{{
          value
        }}</Paragraph
        ><Text strong code copyable type="success">Inline</Text
        ><Link href="#destination">Link</Link></Typography
      >
      <Flex v-if="example === 'Flex'" vertical :gap="8" align="stretch"
        ><div class="box">A</div>
        <div class="box">B</div></Flex
      >
      <Space v-if="example === 'Space'" separator="·" :size="14" wrap
        ><Button>A</Button><Button>B</Button><Button>C</Button></Space
      >
      <Layout v-if="example === 'Layout'"
        ><LayoutHeader>Header</LayoutHeader><LayoutSider :width="140">Side</LayoutSider
        ><LayoutContent>Content</LayoutContent><LayoutFooter>Footer</LayoutFooter></Layout
      >
      <Grid v-if="example === 'Grid'" :columns="{ xs: 2, md: 8 }" :gap="8"
        ><GridCol :span="{ xs: 1, md: 5 }"><div class="box">Wide</div></GridCol
        ><GridCol :span="{ xs: 1, md: 3 }"><div class="box">Small</div></GridCol></Grid
      >
      <App v-if="example === 'App'"><AppActions @done="result = $event" /></App>
      <output>{{ result }}</output>
    </main></ConfigProvider
  >
</template>
