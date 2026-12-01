# Select

## options

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="[...options, { label: 'Lyra', value: 'lyra' }]" />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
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
  <Select :options="options" :size="choices[choice]" />
</template>
```

## status

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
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
  <Select :options="options" :status="choices[choice]" />
</template>
```

## label

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="options" label="Workspace" />
</template>
```

## hint

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="options" hint="Use a short name" />
</template>
```

## error

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="options" error="A project name is required" />
</template>
```

## placeholder

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="options" placeholder="Aurora Studio" />
</template>
```

## searchable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">searchable</Checkbox>
  <Select :options="options" :searchable="enabled" />
</template>
```

## multiple

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">multiple</Checkbox>
  <Select :options="options" :multiple="enabled" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <Select :options="options" :disabled="enabled" />
</template>
```

## allowClear

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">allowClear</Checkbox>
  <Select :options="options" defaultValue="orion" :allowClear="enabled" />
</template>
```

## maxTagCount

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="options" multiple :defaultValue="['aurora', 'orion']" :maxTagCount="1" />
</template>
```

## name

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="options" name="studio" />
</template>
```

## prefix

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="options" prefix="@" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select, type SelectValue } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const value = ref<SelectValue>('orion');
</script>

<template>
  <Select :options="options" @change="value = $event" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="options" defaultValue="orion" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const result = ref('');
</script>

<template>
  <Select :options="options" @change="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onSearch

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const result = ref('');
</script>

<template>
  <Select :options="options" searchable @search="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## filterOption

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select
    :options="options"
    searchable
    :filterOption="(query, option) => option.value.toLowerCase().startsWith(query.toLowerCase())"
  />
</template>
```

## notFoundContent

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="[]" notFoundContent="No matching studios" />
</template>
```

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const shown = ref(false);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Open / close</Button>
  <Select :options="options" @update:open="shown = $event" :open="shown" />
</template>
```

## defaultOpen

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">defaultOpen</Checkbox>
  <Select :options="options" :key="Number(enabled)" :defaultOpen="enabled" />
</template>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const result = ref('');
</script>

<template>
  <Select :options="options" @update:open="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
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
  <Select :options="options" :placement="choices[choice]" />
</template>
```

## popupClassName

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="options" popupClassName="studio-popup" />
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
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="options" :popupStyle="{ border: '2px solid rebeccapurple' }" />
</template>
```

## popupMatchSelectWidth

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">popupMatchSelectWidth</Checkbox>
  <Select :options="options" :popupMatchSelectWidth="enabled" />
</template>
```

## #option

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="options">
    <template #option="{ option }">
      <strong>✦ {{ option.label }}</strong>
    </template>
  </Select>
</template>
```

## #label

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select :options="options" defaultValue="orion">
    <template #label="{ option }">
      <strong>✓ {{ option.label }}</strong>
    </template>
  </Select>
</template>
```

## allowCreate

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select
    multiple
    allowCreate
    label="Project tags"
    placeholder="Choose or type a tag"
    :options="[{ value: 'design', label: 'Design' }]"
  />
</template>
```

## maxCount

```vue
<script setup lang="ts">
import { Select } from 'atelier-ui-vue/select';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Select
    multiple
    :maxCount="2"
    label="Choose two reviewers"
    :options="['Ada', 'Luna', 'Alex'].map((name) => ({ label: name, value: name }))"
  />
</template>
```

## id

```vue
<script setup lang="ts">
import { Select as AtSelect } from 'atelier-ui-vue/select';
</script>

<template>
  <label for="studio-field">Focus project field</label>
  <AtSelect
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    label="Material"
    searchable
    allowClear
    defaultValue="paper"
    id="studio-field"
  />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Select as AtSelect } from 'atelier-ui-vue/select';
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
  <AtSelect
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    label="Material"
    searchable
    allowClear
    defaultValue="paper"
    @update:modelValue="record"
  />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## #empty

```vue
<script setup lang="ts">
import { Select as AtSelect } from 'atelier-ui-vue/select';
</script>

<template>
  <AtSelect label="Material" searchable allowClear defaultValue="paper" :options="[]" defaultOpen>
    <template #empty><strong>No matching projects</strong></template>
  </AtSelect>
</template>
```

## #prefix

```vue
<script setup lang="ts">
import { Select as AtSelect } from 'atelier-ui-vue/select';
</script>

<template>
  <AtSelect
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    label="Material"
    searchable
    allowClear
    defaultValue="paper"
  >
    <template #prefix><strong>$</strong></template>
  </AtSelect>
</template>
```

## #popup-before

```vue
<script setup lang="ts">
import { Select as AtSelect } from 'atelier-ui-vue/select';
</script>

<template>
  <AtSelect
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    label="Material"
    searchable
    allowClear
    defaultValue="paper"
    defaultOpen
  >
    <template #popup-before><strong>Available projects</strong></template>
  </AtSelect>
</template>
```

## #popup

```vue
<script setup lang="ts">
import { Select as AtSelect } from 'atelier-ui-vue/select';
</script>

<template>
  <AtSelect
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    label="Material"
    searchable
    allowClear
    defaultValue="paper"
    defaultOpen
  >
    <template #popup="{ menu, menuProps }">
      <strong>Project directory</strong>
      <component :is="menu" v-bind="menuProps" />
    </template>
  </AtSelect>
</template>
```

## #popup-after

```vue
<script setup lang="ts">
import { Select as AtSelect } from 'atelier-ui-vue/select';
</script>

<template>
  <AtSelect
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    label="Material"
    searchable
    allowClear
    defaultValue="paper"
    defaultOpen
  >
    <template #popup-after><strong>End of project list</strong></template>
  </AtSelect>
</template>
```
