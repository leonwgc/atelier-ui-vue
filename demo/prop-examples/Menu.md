# Menu

## items

```vue
<script setup lang="ts">
import { Menu } from 'atelier-ui-vue/menu';
const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];
</script>

<template>
  <Menu :items="[...items, { key: 'closed', label: 'Archive', disabled: true }]" />
</template>
```

## mode

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Menu } from 'atelier-ui-vue/menu';
const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];
const choices = ['horizontal', 'vertical', 'inline'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="mode"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Menu :items="items" :mode="choices[choice]" />
</template>
```

## selectedKey

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Menu } from 'atelier-ui-vue/menu';
const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];
const value = ref('orion');
</script>

<template>
  <Menu :items="items" @select="value = $event" :selectedKey="value" />
</template>
```

## defaultSelectedKey

```vue
<script setup lang="ts">
import { Menu } from 'atelier-ui-vue/menu';
const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];
</script>

<template>
  <Menu :items="items" defaultSelectedKey="orion" />
</template>
```

## onSelect

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Menu } from 'atelier-ui-vue/menu';
const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];
const result = ref('');
</script>

<template>
  <Menu :items="items" @select="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## openKeys

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Menu } from 'atelier-ui-vue/menu';
const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];
const value = ref(['studio']);
</script>

<template>
  <Menu :items="items" @openChange="value = $event" :openKeys="value" />
</template>
```

## defaultOpenKeys

```vue
<script setup lang="ts">
import { Menu } from 'atelier-ui-vue/menu';
const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];
</script>

<template>
  <Menu :items="items" :defaultOpenKeys="['studio']" />
</template>
```

## onOpenChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Menu } from 'atelier-ui-vue/menu';
const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];
const result = ref('');
</script>

<template>
  <Menu :items="items" @openChange="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## collapsed

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Menu } from 'atelier-ui-vue/menu';
const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">collapsed</Checkbox>
  <Menu :items="items" :collapsed="enabled" />
</template>
```

## theme

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Menu } from 'atelier-ui-vue/menu';
const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];
const choices = ['dark', 'light'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="theme"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Menu :items="items" :theme="choices[choice]" />
</template>
```

## inlineIndent

```vue
<script setup lang="ts">
import { Menu } from 'atelier-ui-vue/menu';
const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];
</script>

<template>
  <Menu :items="items" :defaultOpenKeys="['studio']" :inlineIndent="48" />
</template>
```

## selectable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Menu } from 'atelier-ui-vue/menu';
const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">selectable</Checkbox>
  <Menu :items="items" :selectable="enabled" />
</template>
```

## label

```vue
<script setup lang="ts">
import { Menu } from 'atelier-ui-vue/menu';
const items = [
  { key: 'studio', label: 'Studio', children: [{ key: 'aurora', label: 'Aurora' }] },
  { key: 'orion', label: 'Orion' },
];
</script>

<template>
  <Menu :items="items" label="Workspace" />
</template>
```

## onUpdate:selectedKey

```vue
<script setup lang="ts">
import { Menu as AtMenu } from 'atelier-ui-vue/menu';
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
  <AtMenu
    :items="[
      { key: 'draft', label: 'Draft' },
      { key: 'review', label: 'Review' },
    ]"
    defaultSelectedKey="draft"
    @update:selectedKey="record"
  />
  <output aria-live="polite">update:selectedKey × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:openKeys

```vue
<script setup lang="ts">
import { Menu as AtMenu } from 'atelier-ui-vue/menu';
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
  <AtMenu
    :items="[
      { key: 'draft', label: 'Draft' },
      { key: 'review', label: 'Review' },
    ]"
    defaultSelectedKey="draft"
    @update:openKeys="record"
  />
  <output aria-live="polite">update:openKeys × {{ eventCount }} {{ payload }}</output>
</template>
```

## #label

```vue
<script setup lang="ts">
import { Menu as AtMenu } from 'atelier-ui-vue/menu';
</script>

<template>
  <AtMenu
    :items="[
      { key: 'draft', label: 'Draft' },
      { key: 'review', label: 'Review' },
    ]"
    defaultSelectedKey="draft"
  >
    <template #label="{ item }">
      <strong>{{ item.label }} →</strong>
    </template>
  </AtMenu>
</template>
```

## #icon

```vue
<script setup lang="ts">
import { Menu as AtMenu } from 'atelier-ui-vue/menu';
</script>

<template>
  <AtMenu
    :items="[
      { key: 'draft', label: 'Draft' },
      { key: 'review', label: 'Review' },
    ]"
    defaultSelectedKey="draft"
  >
    <template #icon="{ item }">
      <strong>{{ item.key === 'draft' ? '✎' : '✓' }}</strong>
    </template>
  </AtMenu>
</template>
```
