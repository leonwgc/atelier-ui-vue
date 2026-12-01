# Descriptions

## title

```vue
<script setup lang="ts">
import { Descriptions } from 'atelier-ui-vue/descriptions';
const items = [
  { key: 'name', label: 'Project', children: 'Aurora' },
  { key: 'owner', label: 'Owner', children: 'Luna' },
];
</script>

<template>
  <Descriptions :items="items" title="Project settings" />
</template>
```

## items

```vue
<script setup lang="ts">
import { Descriptions } from 'atelier-ui-vue/descriptions';
const items = [
  { key: 'name', label: 'Project', children: 'Aurora' },
  { key: 'owner', label: 'Owner', children: 'Luna' },
];
</script>

<template>
  <Descriptions :items="items.slice(0, 2).reverse()" />
</template>
```

## column

```vue
<script setup lang="ts">
import { Descriptions } from 'atelier-ui-vue/descriptions';
const items = [
  { key: 'name', label: 'Project', children: 'Aurora' },
  { key: 'owner', label: 'Owner', children: 'Luna' },
];
</script>

<template>
  <Descriptions :items="items" :column="1" />
</template>
```

## bordered

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Descriptions } from 'atelier-ui-vue/descriptions';
const items = [
  { key: 'name', label: 'Project', children: 'Aurora' },
  { key: 'owner', label: 'Owner', children: 'Luna' },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">bordered</Checkbox>
  <Descriptions :items="items" :bordered="enabled" />
</template>
```

## #title

```vue
<script setup lang="ts">
import { Descriptions as AtDescriptions } from 'atelier-ui-vue/descriptions';
</script>

<template>
  <AtDescriptions
    :items="[
      { key: 'name', label: 'Name', children: 'Canvas' },
      { key: 'stock', label: 'Stock', children: '18' },
    ]"
    title="Inventory"
  >
    <template #title><strong>Project settings</strong></template>
  </AtDescriptions>
</template>
```

## #label

```vue
<script setup lang="ts">
import { Descriptions as AtDescriptions } from 'atelier-ui-vue/descriptions';
</script>

<template>
  <AtDescriptions
    :items="[
      { key: 'name', label: 'Name', children: 'Canvas' },
      { key: 'stock', label: 'Stock', children: '18' },
    ]"
    title="Inventory"
  >
    <template #label="{ item }">
      <strong>{{ item.label }} ·</strong>
    </template>
  </AtDescriptions>
</template>
```

## #item

```vue
<script setup lang="ts">
import { Descriptions as AtDescriptions } from 'atelier-ui-vue/descriptions';
</script>

<template>
  <AtDescriptions
    :items="[
      { key: 'name', label: 'Name', children: 'Canvas' },
      { key: 'stock', label: 'Stock', children: '18' },
    ]"
    title="Inventory"
  >
    <template #item="{ item }">
      <strong>{{ item.children }}</strong>
    </template>
  </AtDescriptions>
</template>
```
