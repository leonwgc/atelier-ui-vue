# Collapse

## items

```vue
<script setup lang="ts">
import { Collapse } from 'atelier-ui-vue/collapse';
const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];
</script>

<template>
  <Collapse
    :items="[
      ...items,
      { key: 'archive', title: 'Archive', children: 'Archived projects', disabled: true },
    ]"
  />
</template>
```

## accordion

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Collapse } from 'atelier-ui-vue/collapse';
const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">accordion</Checkbox>
  <Collapse :items="items" :accordion="enabled" />
</template>
```

## activeKey

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Collapse } from 'atelier-ui-vue/collapse';
const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];
const value = ref<string | string[]>('members');
</script>

<template>
  <Collapse :items="items" @change="value = $event" :activeKey="value" />
</template>
```

## defaultActiveKey

```vue
<script setup lang="ts">
import { Collapse } from 'atelier-ui-vue/collapse';
const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];
</script>

<template>
  <Collapse :items="items" defaultActiveKey="members" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Collapse } from 'atelier-ui-vue/collapse';
const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];
const result = ref('');
</script>

<template>
  <Collapse :items="items" @change="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Collapse } from 'atelier-ui-vue/collapse';
const items = [
  { key: 'overview', title: 'Overview', children: 'Aurora Studio' },
  { key: 'members', title: 'Members', children: 'Luna · Alex' },
];
const value = ref<string | string[]>('members');
</script>

<template>
  <Collapse :items="items" @change="value = $event" :modelValue="value" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Collapse as AtCollapse } from 'atelier-ui-vue/collapse';
import { ref } from 'vue';
const eventCount = ref(0);
const payload = ref('');
function record(...values: unknown[]) {
  eventCount.value++;
  payload.value = values
    .map((value) => (value instanceof Event ? value.type : JSON.stringify(value)))
    .join(' · ');
}
</script>

<template>
  <AtCollapse
    :items="[
      { key: 'one', title: 'Draft', children: 'Prepare the draft.' },
      { key: 'two', title: 'Review', children: 'Review the changes.' },
    ]"
    @update:modelValue="record"
  />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:activeKey

```vue
<script setup lang="ts">
import { Collapse as AtCollapse } from 'atelier-ui-vue/collapse';
import { ref } from 'vue';
const eventCount = ref(0);
const payload = ref('');
function record(...values: unknown[]) {
  eventCount.value++;
  payload.value = values
    .map((value) => (value instanceof Event ? value.type : JSON.stringify(value)))
    .join(' · ');
}
</script>

<template>
  <AtCollapse
    :items="[
      { key: 'one', title: 'Draft', children: 'Prepare the draft.' },
      { key: 'two', title: 'Review', children: 'Review the changes.' },
    ]"
    @update:activeKey="record"
  />
  <output aria-live="polite">update:activeKey × {{ eventCount }} {{ payload }}</output>
</template>
```

## #title

```vue
<script setup lang="ts">
import { Collapse as AtCollapse } from 'atelier-ui-vue/collapse';
</script>

<template>
  <AtCollapse
    :items="[
      { key: 'one', title: 'Draft', children: 'Prepare the draft.' },
      { key: 'two', title: 'Review', children: 'Review the changes.' },
    ]"
  >
    <template #title="{ item }">
      <strong>+ {{ item.title }}</strong>
    </template>
  </AtCollapse>
</template>
```

## #panel

```vue
<script setup lang="ts">
import { Collapse as AtCollapse } from 'atelier-ui-vue/collapse';
</script>

<template>
  <AtCollapse
    :items="[
      { key: 'one', title: 'Draft', children: 'Prepare the draft.' },
      { key: 'two', title: 'Review', children: 'Review the changes.' },
    ]"
  >
    <template #panel="{ item }">
      <strong>{{ item.children }}</strong>
    </template>
  </AtCollapse>
</template>
```
