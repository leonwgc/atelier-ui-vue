# Segmented

## options

```vue
<script setup lang="ts">
import { Segmented } from 'atelier-ui-vue/segmented';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Segmented :options="[...options, { label: 'Lyra', value: 'lyra' }]" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Segmented } from 'atelier-ui-vue/segmented';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const value = ref('orion');
</script>

<template>
  <Segmented :options="options" @change="value = $event" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { Segmented } from 'atelier-ui-vue/segmented';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Segmented :options="options" defaultValue="orion" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Segmented } from 'atelier-ui-vue/segmented';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const result = ref('');
</script>

<template>
  <Segmented :options="options" @change="(value) => (result = value ?? '')" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Segmented } from 'atelier-ui-vue/segmented';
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
  <Segmented :options="options" :size="choices[choice]" />
</template>
```

## block

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Segmented } from 'atelier-ui-vue/segmented';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">block</Checkbox>
  <Segmented :options="options" :block="enabled" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Segmented } from 'atelier-ui-vue/segmented';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <Segmented :options="options" :disabled="enabled" />
</template>
```

## vertical

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Segmented } from 'atelier-ui-vue/segmented';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">vertical</Checkbox>
  <Segmented :options="options" :vertical="enabled" />
</template>
```

## shape

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Segmented } from 'atelier-ui-vue/segmented';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const choices = ['round', 'default'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="shape"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Segmented :options="options" :shape="choices[choice]" />
</template>
```

## label

```vue
<script setup lang="ts">
import { Segmented } from 'atelier-ui-vue/segmented';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Segmented :options="options" label="Workspace" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Segmented as AtSegmented } from 'atelier-ui-vue/segmented';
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
  <AtSegmented
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    defaultValue="canvas"
    @update:modelValue="record"
  />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## #icon

```vue
<script setup lang="ts">
import { Segmented as AtSegmented } from 'atelier-ui-vue/segmented';
</script>

<template>
  <AtSegmented
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    defaultValue="canvas"
  >
    <template #icon="{ option }">
      <strong>{{ option.value === 'canvas' ? '▧' : '▤' }}</strong>
    </template>
  </AtSegmented>
</template>
```

## #option

```vue
<script setup lang="ts">
import { Segmented as AtSegmented } from 'atelier-ui-vue/segmented';
</script>

<template>
  <AtSegmented
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    defaultValue="canvas"
  >
    <template #option="{ option }">
      <strong>{{ option.label }} · Material</strong>
    </template>
  </AtSegmented>
</template>
```
