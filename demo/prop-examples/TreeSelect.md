# TreeSelect

## treeData

```vue
<script setup lang="ts">
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="[...branches, { value: 'design', label: 'Design' }]" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { TreeSelect, type TreeSelectValue } from 'atelier-ui-vue/tree-select';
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
const value = ref<TreeSelectValue>('orion');
</script>

<template>
  <TreeSelect :treeData="branches" @change="value = $event" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" defaultValue="orion" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" @change="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## multiple

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">multiple</Checkbox>
  <TreeSelect :treeData="branches" :multiple="enabled" />
</template>
```

## treeCheckable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">treeCheckable</Checkbox>
  <TreeSelect :treeData="branches" treeDefaultExpandAll :treeCheckable="enabled" />
</template>
```

## showSearch

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" :showSearch="enabled" />
</template>
```

## treeDefaultExpandAll

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">treeDefaultExpandAll</Checkbox>
  <TreeSelect :treeData="branches" :treeDefaultExpandAll="enabled" />
</template>
```

## treeDefaultExpandedKeys

```vue
<script setup lang="ts">
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" :treeDefaultExpandedKeys="['studio']" />
</template>
```

## placeholder

```vue
<script setup lang="ts">
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" placeholder="Aurora Studio" />
</template>
```

## notFoundContent

```vue
<script setup lang="ts">
import { TreeSelect } from 'atelier-ui-vue/tree-select';
</script>

<template>
  <TreeSelect :treeData="[]" notFoundContent="No matching studios" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" :disabled="enabled" />
</template>
```

## allowClear

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" defaultValue="orion" :allowClear="enabled" />
</template>
```

## maxTagCount

```vue
<script setup lang="ts">
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect
    :treeData="branches"
    multiple
    :defaultValue="['aurora', 'orion']"
    treeDefaultExpandAll
    :maxTagCount="1"
  />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" :size="choices[choice]" />
</template>
```

## status

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" :status="choices[choice]" />
</template>
```

## label

```vue
<script setup lang="ts">
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" label="Workspace" />
</template>
```

## hint

```vue
<script setup lang="ts">
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" hint="Use a short name" />
</template>
```

## error

```vue
<script setup lang="ts">
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" error="A project name is required" />
</template>
```

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" @update:open="shown = $event" :open="shown" />
</template>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" @update:open="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" :placement="choices[choice]" />
</template>
```

## popupClassName

```vue
<script setup lang="ts">
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" popupClassName="studio-popup" />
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
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
  <TreeSelect :treeData="branches" :popupStyle="{ border: '2px solid rebeccapurple' }" />
</template>
```

## popupMatchSelectWidth

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { TreeSelect } from 'atelier-ui-vue/tree-select';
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
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">popupMatchSelectWidth</Checkbox>
  <TreeSelect :treeData="branches" :popupMatchSelectWidth="enabled" />
</template>
```

## virtual

```vue
<script setup lang="ts">
import { TreeSelect } from 'atelier-ui-vue/tree-select';
const projects = Array.from({ length: 2000 }, (_, i) => ({
  value: String(i),
  label: 'Project ' + (i + 1),
}));
</script>

<template>
  <TreeSelect :treeData="projects" :virtual="{ height: 200 }" showSearch label="Project directory" />
</template>
```

## defaultOpen

```vue
<script setup lang="ts">
import { TreeSelect as AtTreeSelect } from 'atelier-ui-vue/tree-select';
</script>

<template>
  <AtTreeSelect
    :treeData="[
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
import { TreeSelect as AtTreeSelect } from 'atelier-ui-vue/tree-select';
</script>

<template>
  <label for="studio-field">Focus project field</label>
  <AtTreeSelect
    :treeData="[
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
import { TreeSelect as AtTreeSelect } from 'atelier-ui-vue/tree-select';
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
  <AtTreeSelect
    :treeData="[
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
import { TreeSelect as AtTreeSelect } from 'atelier-ui-vue/tree-select';
</script>

<template>
  <AtTreeSelect label="Material" :treeData="[]" defaultOpen>
    <template #empty><strong>No matching projects</strong></template>
  </AtTreeSelect>
</template>
```
