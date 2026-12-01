<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Modal, useModal } from 'atelier-ui-vue/modal';
import { Drawer } from 'atelier-ui-vue/drawer';
import { Dropdown } from 'atelier-ui-vue/dropdown';
import { Popover } from 'atelier-ui-vue/popover';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
import { Space } from 'atelier-ui-vue/space';
import { Typography } from 'atelier-ui-vue/typography';
import { FloatButton } from 'atelier-ui-vue/float-button';
import { Tour } from 'atelier-ui-vue/tour';
import { useMessage } from 'atelier-ui-vue/message';
import { useNotification } from 'atelier-ui-vue/notification';
import ActionTrigger from './ActionTrigger.vue';

const requested = ref(false),
  accept = ref(false),
  menu = ref(false),
  disabled = ref(false);
const eventLog = ref<string[]>([]);
const log = (event: string) => eventLog.value.push(event);
function request(open: boolean) {
  requested.value = open;
  if (accept.value) menu.value = open;
}
const dialog = ref(false),
  drawer = ref(false),
  popup = ref(false),
  inTour = ref(false),
  current = ref(0);
const tip = ref(false),
  showExtra = ref(false),
  target = ref<HTMLElement | null>(null);
const { Text, Paragraph } = Typography;
const model = ref('Initial');
const { confirm } = useModal();
const message = useMessage({ duration: 0 }),
  notification = useNotification({ duration: 0 });
let rejectFirst: (() => void) | undefined,
  attempts = 0;
const wait = () =>
  confirm({
    title: 'Async dialog',
    danger: true,
    okText: 'Commit',
    cancelText: 'Cancel',
    onOk: async () => {
      log('ok');
      if (++attempts === 1)
        await new Promise<void>((_, reject) => {
          rejectFirst = () => reject(Error('Retry required'));
        });
    },
    onCancel: () => log('cancel'),
  });
const controls = [
  {
    key: 'group',
    type: 'group' as const,
    label: 'Team',
    children: [
      { key: 'x', label: 'Block', disabled: true },
      { key: 'a', label: 'Able', danger: true, onClick: () => log('item-a') },
      { key: 'b', label: 'Beta', onClick: () => log('item-b') },
    ],
  },
];
const steps = [
  {
    title: 'First',
    target: () => target.value,
    placement: 'top-start' as const,
    mask: false,
    nextButtonProps: { onClick: () => log('step-next') },
  },
  { title: 'Finish', description: 'Second step' },
];
const trace = ref(0);
function notify() {
  message.warning('Saved', { onClose: () => trace.value++ });
  notification.success({
    title: 'Done',
    description: 'Complete',
    placement: 'bottom-left',
    onClose: () => trace.value++,
  });
}
</script>
<template>
  <section aria-label="Dropdown checks">
    <Button data-id="accept" @click="accept = !accept">Bind model</Button>
    <Button data-id="disable" @click="disabled = !disabled">Disable</Button>
    <Dropdown
      :open="menu"
      :disabled="disabled"
      :items="controls"
      placement="top-end"
      match-trigger-width
      show-arrow
      @update:open="request"
      @select="(key) => log('select-' + key)"
    >
      <template #default="{ triggerProps }"
        ><ActionTrigger v-bind="triggerProps" :action="() => log('trigger')"
          >Custom action</ActionTrigger
        ></template
      >
      <template #item="{ item }"
        ><strong>{{ item.label }}</strong></template
      >
    </Dropdown>
    <Button data-id="after-menu">After menu</Button>
    <span data-request>{{ requested }}</span>
  </section>
  <Button data-id="dialog" @click="dialog = true">Open dialog</Button>
  <Modal v-model:open="dialog" title="Workspace" :mask-closable="false" :width="290" :footer="null">
    <template #description><em>Dialog details</em></template>
    <Popover v-model:open="popup" placement="right-end"
      ><Button>Nested popup</Button> <template #title><strong>Popup title</strong></template
      ><template #content><Button>Inside popup</Button></template>
    </Popover>
    <Button @click="drawer = true">Open drawer</Button>
    <Drawer
      v-model:open="drawer"
      placement="bottom"
      height="120px"
      :close-on-escape="false"
      title="Nested drawer"
      ><Button @click="drawer = false">Dismiss drawer</Button></Drawer
    >
  </Modal>
  <Popconfirm v-model:open="tip" title="Confirm?" :show-cancel="true" :on-confirm="() => log('confirm')">
    <Button>Ask</Button><template #okText><em>Agree</em></template
    ><template #cancelText>Skip</template>
  </Popconfirm>
  <Button data-id="async" @click="wait">Open async</Button>
  <Button data-id="reject" @click="rejectFirst?.()">Reject first attempt</Button>
  <div data-id="spacing">
    <Space direction="vertical" :size="6"
      ><span>One</span><span v-if="showExtra">Two</span><span>Three</span
      ><template #separator><i>or</i></template></Space
    >
  </div>
  <Button data-id="space-change" @click="showExtra = !showExtra">Toggle middle</Button>
  <Paragraph
    :editable="{
      maxLength: 12,
      onEnd: () => log('end'),
      onCancel: () => log('cancel-edit'),
      onChange: (text) => (model = text),
    }"
    :ellipsis="{ rows: 1, expandable: true, onExpand: () => log('expanded') }"
    >{{ model }}</Paragraph
  >
  <Text strong italic underline delete mark keyboard code :copyable="{ onCopy: () => log('copied') }"
    >Rich</Text
  >
  <div ref="target" data-id="target">Tour target</div>
  <Button data-id="tour" @click="inTour = true">Open tour</Button>
  <Tour
    v-model:open="inTour"
    v-model:current="current"
    :steps="steps"
    :gap="4"
    :radius="7"
    :scroll-into-view-options="false"
  >
    <template #indicators="{ current, total }">{{ current + 1 }} / {{ total }}</template>
    <template #nextButton="{ current }">{{ current === 0 ? 'Continue' : 'Complete' }}</template>
  </Tour>
  <FloatButton.BackTop
    :visibility-height="-1"
    :badge="{ count: 7 }"
    html-type="reset"
    inline
    tooltip="Return"
  >
    <template #description>Return</template>
  </FloatButton.BackTop>
  <Button data-id="notify" @click="notify">Notify</Button>
  <Button
    data-id="clear"
    @click="
      message.destroy();
      notification.destroy();
    "
    >Clear</Button
  >
  <span data-trace>{{ trace }}</span>
  <pre data-log>{{ eventLog.join(',') }}</pre>
</template>
