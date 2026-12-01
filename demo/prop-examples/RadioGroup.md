# RadioGroup

## options

```vue
<script setup lang="ts">
import { RadioGroup } from 'atelier-ui-vue/radio';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <RadioGroup :options="[...options, { label: 'Lyra', value: 'lyra' }]" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { RadioGroup } from 'atelier-ui-vue/radio';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const value = ref('orion');
</script>

<template>
  <RadioGroup :options="options" @change="value = $event" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { RadioGroup } from 'atelier-ui-vue/radio';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <RadioGroup :options="options" defaultValue="orion" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { RadioGroup } from 'atelier-ui-vue/radio';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const result = ref('');
</script>

<template>
  <RadioGroup :options="options" @change="(value) => (result = value ?? '')" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## name

```vue
<script setup lang="ts">
import { RadioGroup } from 'atelier-ui-vue/radio';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <RadioGroup :options="options" name="studio" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { RadioGroup } from 'atelier-ui-vue/radio';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <RadioGroup :options="options" :disabled="enabled" />
</template>
```

## class

```vue
<script setup lang="ts">
import { RadioGroup } from 'atelier-ui-vue/radio';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <RadioGroup :options="options" class="studio-accent" />
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { RadioGroup as AtRadioGroup } from 'atelier-ui-vue/radio';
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
  <AtRadioGroup
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    defaultValue="paper"
    @update:modelValue="record"
  />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## #option

```vue
<script setup lang="ts">
import { RadioGroup as AtRadioGroup } from 'atelier-ui-vue/radio';
</script>

<template>
  <AtRadioGroup
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    defaultValue="paper"
  >
    <template #option="{ option }">
      <strong>{{ option.label }} · Studio</strong>
    </template>
  </AtRadioGroup>
</template>
```
