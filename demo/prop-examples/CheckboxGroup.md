# CheckboxGroup

## options

```vue
<script setup lang="ts">
import { CheckboxGroup } from 'atelier-ui-vue/checkbox';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <CheckboxGroup :options="[...options, { label: 'Lyra', value: 'lyra' }]" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { CheckboxGroup } from 'atelier-ui-vue/checkbox';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const value = ref(['orion']);
</script>

<template>
  <CheckboxGroup :options="options" @change="value = $event" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { CheckboxGroup } from 'atelier-ui-vue/checkbox';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <CheckboxGroup :options="options" :defaultValue="['orion']" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { CheckboxGroup } from 'atelier-ui-vue/checkbox';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const result = ref('');
</script>

<template>
  <CheckboxGroup :options="options" @change="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { CheckboxGroup } from 'atelier-ui-vue/checkbox';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <CheckboxGroup :options="options" :disabled="enabled" />
</template>
```

## class

```vue
<script setup lang="ts">
import { CheckboxGroup } from 'atelier-ui-vue/checkbox';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <CheckboxGroup :options="options" class="studio-accent" />
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## name

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { CheckboxGroup } from 'atelier-ui-vue/checkbox';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const submitted = ref('');
function submit(event: Event) {
  if (event.currentTarget instanceof HTMLFormElement)
    submitted.value = new FormData(event.currentTarget).getAll('projects').join(', ');
}
</script>

<template>
  <form @submit.prevent="submit">
    <CheckboxGroup name="projects" :options="options" :defaultValue="['aurora']" />
    <Button type="submit">Read selected projects</Button>
    <output aria-live="polite">{{ submitted }}</output>
  </form>
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { CheckboxGroup as AtCheckboxGroup } from 'atelier-ui-vue/checkbox';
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
  <AtCheckboxGroup
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    :defaultValue="['canvas']"
    @update:modelValue="record"
  />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## #option

```vue
<script setup lang="ts">
import { CheckboxGroup as AtCheckboxGroup } from 'atelier-ui-vue/checkbox';
</script>

<template>
  <AtCheckboxGroup
    :options="[
      { label: 'Canvas', value: 'canvas' },
      { label: 'Paper', value: 'paper' },
      { label: 'Glass', value: 'glass', disabled: true },
    ]"
    :defaultValue="['canvas']"
  >
    <template #option="{ option }">
      <strong>{{ option.label }} · Studio</strong>
    </template>
  </AtCheckboxGroup>
</template>
```
