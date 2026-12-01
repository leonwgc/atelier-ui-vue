# Tabs

## items

```vue
<script setup lang="ts">
import { Tabs } from 'atelier-ui-vue/tabs';
const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];
</script>

<template>
  <Tabs
    :items="[
      ...items,
      { key: 'archive', label: 'Archive', children: 'Archived projects', disabled: true },
    ]"
  />
</template>
```

## activeKey

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tabs } from 'atelier-ui-vue/tabs';
const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];
const value = ref('members');
</script>

<template>
  <Tabs :items="items" @change="value = $event" :activeKey="value" />
</template>
```

## defaultActiveKey

```vue
<script setup lang="ts">
import { Tabs } from 'atelier-ui-vue/tabs';
const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];
</script>

<template>
  <Tabs :items="items" defaultActiveKey="members" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tabs } from 'atelier-ui-vue/tabs';
const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];
const result = ref('');
</script>

<template>
  <Tabs :items="items" @change="(value) => (result = value ?? '')" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## orientation

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Tabs } from 'atelier-ui-vue/tabs';
const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];
const choices = ['vertical', 'horizontal'] as const;
const index = ref(0);
</script>

<template>
  <Select
    label="orientation"
    class="prop-demo__choice"
    size="sm"
    :options="choices.map((item, i) => ({ value: String(i), label: item }))"
    :modelValue="String(index)"
    @change="(value) => (index = Number(value))"
  />
  <Tabs :orientation="choices[index]" :items="items" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tabs } from 'atelier-ui-vue/tabs';
const items = [
  { key: 'overview', label: 'Overview', children: 'Aurora Studio' },
  { key: 'members', label: 'Members', children: 'Luna · Alex' },
];
const value = ref('members');
</script>

<template>
  <Tabs :items="items" @change="value = $event" :modelValue="value" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Tabs as AtTabs } from 'atelier-ui-vue/tabs';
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
  <AtTabs
    :items="[
      { key: 'one', label: 'Draft', children: 'Prepare the draft.' },
      { key: 'two', label: 'Review', children: 'Review the changes.' },
    ]"
    @update:modelValue="record"
  />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:activeKey

```vue
<script setup lang="ts">
import { Tabs as AtTabs } from 'atelier-ui-vue/tabs';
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
  <AtTabs
    :items="[
      { key: 'one', label: 'Draft', children: 'Prepare the draft.' },
      { key: 'two', label: 'Review', children: 'Review the changes.' },
    ]"
    @update:activeKey="record"
  />
  <output aria-live="polite">update:activeKey × {{ eventCount }} {{ payload }}</output>
</template>
```

## #label

```vue
<script setup lang="ts">
import { Tabs as AtTabs } from 'atelier-ui-vue/tabs';
</script>

<template>
  <AtTabs
    :items="[
      { key: 'one', label: 'Draft', children: 'Prepare the draft.' },
      { key: 'two', label: 'Review', children: 'Review the changes.' },
    ]"
  >
    <template #label="{ item }">
      <strong>{{ item.label }} →</strong>
    </template>
  </AtTabs>
</template>
```

## #panel

```vue
<script setup lang="ts">
import { Tabs as AtTabs } from 'atelier-ui-vue/tabs';
</script>

<template>
  <AtTabs
    :items="[
      { key: 'one', label: 'Draft', children: 'Prepare the draft.' },
      { key: 'two', label: 'Review', children: 'Review the changes.' },
    ]"
  >
    <template #panel="{ item }">
      <strong>{{ item.children }}</strong>
    </template>
  </AtTabs>
</template>
```
