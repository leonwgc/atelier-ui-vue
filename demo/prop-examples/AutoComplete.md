# AutoComplete

## options

```vue
<script setup lang="ts">
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete :options="[...options, { label: 'Lyra', value: 'lyra' }]" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const value = ref('orion');
</script>

<template>
  <AutoComplete :options="options" @change="value = $event" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete :options="options" defaultValue="orion" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const result = ref('');
</script>

<template>
  <AutoComplete :options="options" @change="(value) => (result = value ?? '')" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onSelect

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const result = ref('');
</script>

<template>
  <AutoComplete :options="options" @select="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onSearch

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const result = ref('');
</script>

<template>
  <AutoComplete :options="options" @search="(value) => (result = value ?? '')" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## filterOption

```vue
<script setup lang="ts">
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete
    :options="options"
    :filterOption="(query, option) => option.value.toLowerCase().startsWith(query.toLowerCase())"
  />
</template>
```

## highlight

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">highlight</Checkbox>
  <AutoComplete :options="options" :highlight="enabled" />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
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
  <AutoComplete :options="options" :size="choices[choice]" />
</template>
```

## status

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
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
  <AutoComplete :options="options" :status="choices[choice]" />
</template>
```

## label

```vue
<script setup lang="ts">
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete :options="options" label="Workspace" />
</template>
```

## hint

```vue
<script setup lang="ts">
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete :options="options" hint="Use a short name" />
</template>
```

## error

```vue
<script setup lang="ts">
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete :options="options" error="A project name is required" />
</template>
```

## allowClear

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">allowClear</Checkbox>
  <AutoComplete :options="options" defaultValue="orion" :allowClear="enabled" />
</template>
```

## prefix

```vue
<script setup lang="ts">
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete :options="options" prefix="@" />
</template>
```

## suffix

```vue
<script setup lang="ts">
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete :options="options" suffix="USD" />
</template>
```

## notFoundContent

```vue
<script setup lang="ts">
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete :options="[]" notFoundContent="No matching studios" />
</template>
```

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const shown = ref(false);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Open / close</Button>
  <AutoComplete :options="options" @update:open="shown = $event" :open="shown" />
</template>
```

## defaultOpen

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">defaultOpen</Checkbox>
  <AutoComplete :options="options" :key="Number(enabled)" :defaultOpen="enabled" />
</template>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const result = ref('');
</script>

<template>
  <AutoComplete :options="options" @update:open="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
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
  <AutoComplete :options="options" :placement="choices[choice]" />
</template>
```

## popupClassName

```vue
<script setup lang="ts">
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete :options="options" popupClassName="studio-popup" />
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
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete :options="options" :popupStyle="{ border: '2px solid rebeccapurple' }" />
</template>
```

## popupMatchSelectWidth

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">popupMatchSelectWidth</Checkbox>
  <AutoComplete :options="options" :popupMatchSelectWidth="enabled" />
</template>
```

## #option

```vue
<script setup lang="ts">
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete :options="options">
    <template #option="{ option }">
      <strong>✦ {{ option.label }}</strong>
    </template>
  </AutoComplete>
</template>
```

## placeholder

```vue
<script setup lang="ts">
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete :options="options" placeholder="Aurora Studio" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { AutoComplete } from 'atelier-ui-vue/auto-complete';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <AutoComplete :options="options" disabled />
</template>
```

## id

```vue
<script setup lang="ts">
import { AutoComplete as AtAutoComplete } from 'atelier-ui-vue/auto-complete';
</script>

<template>
  <label for="studio-field">Focus project field</label>
  <AtAutoComplete
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    label="Material"
    placeholder="Canvas"
    id="studio-field"
  />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { AutoComplete as AtAutoComplete } from 'atelier-ui-vue/auto-complete';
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
  <AtAutoComplete
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    label="Material"
    placeholder="Canvas"
    @update:modelValue="record"
  />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## #empty

```vue
<script setup lang="ts">
import { AutoComplete as AtAutoComplete } from 'atelier-ui-vue/auto-complete';
</script>

<template>
  <AtAutoComplete label="Material" placeholder="Canvas" :options="[]" defaultOpen>
    <template #empty><strong>No matching projects</strong></template>
  </AtAutoComplete>
</template>
```

## #prefix

```vue
<script setup lang="ts">
import { AutoComplete as AtAutoComplete } from 'atelier-ui-vue/auto-complete';
</script>

<template>
  <AtAutoComplete
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    label="Material"
    placeholder="Canvas"
  >
    <template #prefix><strong>$</strong></template>
  </AtAutoComplete>
</template>
```

## #suffix

```vue
<script setup lang="ts">
import { AutoComplete as AtAutoComplete } from 'atelier-ui-vue/auto-complete';
</script>

<template>
  <AtAutoComplete
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    label="Material"
    placeholder="Canvas"
  >
    <template #suffix><strong>USD</strong></template>
  </AtAutoComplete>
</template>
```

## #popup-before

```vue
<script setup lang="ts">
import { AutoComplete as AtAutoComplete } from 'atelier-ui-vue/auto-complete';
</script>

<template>
  <AtAutoComplete
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    label="Material"
    placeholder="Canvas"
    defaultOpen
  >
    <template #popup-before><strong>Available projects</strong></template>
  </AtAutoComplete>
</template>
```

## #popup

```vue
<script setup lang="ts">
import { AutoComplete as AtAutoComplete } from 'atelier-ui-vue/auto-complete';
</script>

<template>
  <AtAutoComplete
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    label="Material"
    placeholder="Canvas"
    defaultOpen
  >
    <template #popup="{ menu, menuProps }">
      <strong>Suggested projects</strong>
      <component :is="menu" v-bind="menuProps" />
    </template>
  </AtAutoComplete>
</template>
```

## #popup-after

```vue
<script setup lang="ts">
import { AutoComplete as AtAutoComplete } from 'atelier-ui-vue/auto-complete';
</script>

<template>
  <AtAutoComplete
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    label="Material"
    placeholder="Canvas"
    defaultOpen
  >
    <template #popup-after><strong>End of project list</strong></template>
  </AtAutoComplete>
</template>
```
