# Cascader

## options

```vue
<script setup lang="ts">
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
</script>

<template>
  <Cascader :options="[...branches, { value: 'design', label: 'Design' }]" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
const value = ref(['studio', 'orion']);
</script>

<template>
  <Cascader :options="branches" @change="value = $event.flat()" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
</script>

<template>
  <Cascader :options="branches" :defaultValue="['studio', 'orion']" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
const result = ref('');
</script>

<template>
  <Cascader :options="branches" @change="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## placeholder

```vue
<script setup lang="ts">
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
</script>

<template>
  <Cascader :options="branches" placeholder="Aurora Studio" />
</template>
```

## expandTrigger

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
const choices = ['hover', 'click'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="expandTrigger"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Cascader :options="branches" :expandTrigger="choices[choice]" />
</template>
```

## changeOnSelect

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">changeOnSelect</Checkbox>
  <Cascader :options="branches" :changeOnSelect="enabled" />
</template>
```

## showSearch

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showSearch</Checkbox>
  <Cascader :options="branches" :showSearch="enabled" />
</template>
```

## #display

```vue
<script setup lang="ts">
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
</script>

<template>
  <Cascader :options="branches">
    <template #display="{ labels }">{{ labels.join(' → ') }}</template>
  </Cascader>
</template>
```

## notFoundContent

```vue
<script setup lang="ts">
import { Cascader } from 'atelier-ui-vue/cascader';
</script>

<template>
  <Cascader :options="[]" notFoundContent="No matching studios" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <Cascader :options="branches" :disabled="enabled" />
</template>
```

## allowClear

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">allowClear</Checkbox>
  <Cascader :options="branches" :defaultValue="['studio', 'orion']" :allowClear="enabled" />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
const choices = ['lg', 'sm', 'md'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="size"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Cascader :options="branches" :size="choices[choice]" />
</template>
```

## status

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
const choices = ['warning', 'error'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="status"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Cascader :options="branches" :status="choices[choice]" />
</template>
```

## label

```vue
<script setup lang="ts">
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
</script>

<template>
  <Cascader :options="branches" label="Workspace" />
</template>
```

## hint

```vue
<script setup lang="ts">
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
</script>

<template>
  <Cascader :options="branches" hint="Use a short name" />
</template>
```

## error

```vue
<script setup lang="ts">
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
</script>

<template>
  <Cascader :options="branches" error="A project name is required" />
</template>
```

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
const shown = ref(false);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Open / close</Button>
  <Cascader :options="branches" @update:open="shown = $event" :open="shown" />
</template>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
const result = ref('');
</script>

<template>
  <Cascader :options="branches" @update:open="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
const choices = [
  'top-start',
  'top',
  'bottom',
  'left',
  'right',
  'bottom-start',
  'bottom-end',
  'top-end',
  'right-start',
  'right-end',
  'left-start',
  'left-end',
] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="placement"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Cascader :options="branches" :placement="choices[choice]" />
</template>
```

## popupClassName

```vue
<script setup lang="ts">
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
</script>

<template>
  <Cascader :options="branches" popupClassName="studio-popup" />
</template>

<style>
.studio-popup {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## popupStyle

```vue
<script setup lang="ts">
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
</script>

<template>
  <Cascader :options="branches" :popupStyle="{ border: '2px solid rebeccapurple' }" />
</template>
```

## multiple

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Cascader } from 'atelier-ui-vue/cascader';
const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];
const paths = ref<string[][]>([]);
</script>

<template>
  <Cascader
    multiple
    showSearch
    :options="branches"
    :modelValue="paths"
    @change="paths = $event.map((path) => (Array.isArray(path) ? path : [path]))"
    label="Project locations"
  />
  <output aria-live="polite">{{ paths.map((path) => path.join(' / ')).join(', ') || '—' }}</output>
</template>
```

## defaultOpen

```vue
<script setup lang="ts">
import { Cascader as AtCascader } from 'atelier-ui-vue/cascader';
</script>

<template>
  <AtCascader
    :options="[
      {
        label: 'Material',
        value: 'material',
        children: [
          { label: 'Canvas', value: 'canvas' },
          { label: 'Paper', value: 'paper' },
          { label: 'Glass', value: 'glass', disabled: true },
        ],
      },
    ]"
    label="Material"
    defaultOpen
  />
</template>
```

## id

```vue
<script setup lang="ts">
import { Cascader as AtCascader } from 'atelier-ui-vue/cascader';
</script>

<template>
  <label for="studio-field">Focus project field</label>
  <AtCascader
    :options="[
      {
        label: 'Material',
        value: 'material',
        children: [
          { label: 'Canvas', value: 'canvas' },
          { label: 'Paper', value: 'paper' },
          { label: 'Glass', value: 'glass', disabled: true },
        ],
      },
    ]"
    label="Material"
    id="studio-field"
  />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Cascader as AtCascader } from 'atelier-ui-vue/cascader';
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
  <AtCascader
    :options="[
      {
        label: 'Material',
        value: 'material',
        children: [
          { label: 'Canvas', value: 'canvas' },
          { label: 'Paper', value: 'paper' },
          { label: 'Glass', value: 'glass', disabled: true },
        ],
      },
    ]"
    label="Material"
    @update:modelValue="record"
  />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## #empty

```vue
<script setup lang="ts">
import { Cascader as AtCascader } from 'atelier-ui-vue/cascader';
</script>

<template>
  <AtCascader label="Material" :options="[]" defaultOpen>
    <template #empty><strong>No matching projects</strong></template>
  </AtCascader>
</template>
```
