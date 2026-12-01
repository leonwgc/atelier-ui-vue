# Transfer

## dataSource

```vue
<script setup lang="ts">
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
</script>

<template>
  <Transfer :dataSource="projects.slice(0, 2)" />
</template>
```

## targetKeys

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const value = ref(['orion']);
</script>

<template>
  <Transfer :dataSource="projects" @change="value = $event" :targetKeys="value" />
</template>
```

## defaultTargetKeys

```vue
<script setup lang="ts">
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
</script>

<template>
  <Transfer :dataSource="projects" :defaultTargetKeys="['orion']" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const result = ref('');
</script>

<template>
  <Transfer :dataSource="projects" @change="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## selectedKeys

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const value = ref(['orion']);
</script>

<template>
  <Transfer
    :dataSource="projects"
    @selectChange="(left, right) => (value = [...left, ...right])"
    :selectedKeys="value"
  />
</template>
```

## onSelectChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const result = ref('');
</script>

<template>
  <Transfer :dataSource="projects" @selectChange="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## titles

```vue
<script setup lang="ts">
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
</script>

<template>
  <Transfer :dataSource="projects" :titles="['Available', 'Members']" />
</template>
```

## operations

```vue
<script setup lang="ts">
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
</script>

<template>
  <Transfer :dataSource="projects" :operations="['Add →', '← Remove']" />
</template>
```

## showSearch

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showSearch</Checkbox>
  <Transfer :dataSource="projects" :showSearch="enabled" />
</template>
```

## searchPlaceholder

```vue
<script setup lang="ts">
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
</script>

<template>
  <Transfer :dataSource="projects" showSearch searchPlaceholder="Find a project" />
</template>
```

## filterOption

```vue
<script setup lang="ts">
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
</script>

<template>
  <Transfer
    :dataSource="projects"
    showSearch
    :filterOption="(query, project) => project.title.toLowerCase().startsWith(query.toLowerCase())"
  />
</template>
```

## showSelectAll

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showSelectAll</Checkbox>
  <Transfer :dataSource="projects" :showSelectAll="enabled" />
</template>
```

## oneWay

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">oneWay</Checkbox>
  <Transfer :dataSource="projects" :oneWay="enabled" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <Transfer :dataSource="projects" :disabled="enabled" />
</template>
```

## listStyle

```vue
<script setup lang="ts">
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
</script>

<template>
  <Transfer :dataSource="projects" :listStyle="{ minHeight: 160 }" />
</template>
```

## notFoundContent

```vue
<script setup lang="ts">
import { Transfer } from 'atelier-ui-vue/transfer';
</script>

<template>
  <Transfer :dataSource="[]" notFoundContent="No matching studios" />
</template>
```

## #footer

```vue
<script setup lang="ts">
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
</script>

<template>
  <Transfer :dataSource="projects">
    <template #footer="info">
      <small>{{ info.selected }}/ {{ info.total }}</small>
    </template>
  </Transfer>
</template>
```

## #item

```vue
<script setup lang="ts">
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
</script>

<template>
  <Transfer :dataSource="projects">
    <template #item="{ item: project }">
      <strong>✦ {{ project.title }}</strong>
    </template>
  </Transfer>
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Transfer } from 'atelier-ui-vue/transfer';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const value = ref(['orion']);
</script>

<template>
  <Transfer :dataSource="projects" @change="value = $event" :modelValue="value" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Transfer as AtTransfer } from 'atelier-ui-vue/transfer';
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
  <AtTransfer
    :dataSource="[
      { key: 'a', title: 'Canvas' },
      { key: 'b', title: 'Paper' },
    ]"
    :defaultTargetKeys="['b']"
    showSearch
    @update:modelValue="record"
  />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:targetKeys

```vue
<script setup lang="ts">
import { Transfer as AtTransfer } from 'atelier-ui-vue/transfer';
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
  <AtTransfer
    :dataSource="[
      { key: 'a', title: 'Canvas' },
      { key: 'b', title: 'Paper' },
    ]"
    :defaultTargetKeys="['b']"
    showSearch
    showSelectAll
    @update:targetKeys="record"
  />
  <output aria-live="polite">update:targetKeys × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:selectedKeys

```vue
<script setup lang="ts">
import { Transfer as AtTransfer } from 'atelier-ui-vue/transfer';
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
  <AtTransfer
    :dataSource="[
      { key: 'a', title: 'Canvas' },
      { key: 'b', title: 'Paper' },
    ]"
    :defaultTargetKeys="['b']"
    showSearch
    @update:selectedKeys="record"
  />
  <output aria-live="polite">update:selectedKeys × {{ eventCount }} {{ payload }}</output>
</template>
```

## #empty

```vue
<script setup lang="ts">
import { Transfer as AtTransfer } from 'atelier-ui-vue/transfer';
</script>

<template>
  <AtTransfer :defaultTargetKeys="['b']" showSearch :dataSource="[]">
    <template #empty><strong>No matching projects</strong></template>
  </AtTransfer>
</template>
```
