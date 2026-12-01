<script setup lang="ts">
import { App } from 'atelier-ui-vue/app';
import { Button } from 'atelier-ui-vue/button';
const api = App.useApp();
const emit = defineEmits<{ done: [value: string] }>();
let failed = false;
const show = () =>
  api.modal.confirm({
    title: 'Proceed?',
    content: 'Content',
    onOk: async () => {
      if (!failed) {
        failed = true;
        throw Error('Try again');
      }
      emit('done', 'Confirmed');
    },
  });
</script>
<template>
  <Button @click="api.message.success('Saved', { duration: 0 })">Message</Button
  ><Button @click="api.notification.info({ title: 'News', description: 'Details', duration: 0 })"
    >Notification</Button
  ><Button @click="show">Confirm</Button>
</template>
