# Mentions

## options

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions :options="[...options, { label: 'Lyra', value: 'lyra' }]" placeholder="@aurora" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const value = ref('@aurora ');
</script>

<template>
  <Mentions :options="options" placeholder="@aurora" @change="value = $event" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions :options="options" placeholder="@aurora" defaultValue="@aurora " />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const result = ref('');
</script>

<template>
  <Mentions :options="options" placeholder="@aurora" @change="(value) => (result = value ?? '')" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onSelect

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const result = ref('');
</script>

<template>
  <Mentions
    :options="options"
    placeholder="Type @ to mention someone"
    @select="(value) => (result = JSON.stringify(value))"
  />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onSearch

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
const result = ref('');
</script>

<template>
  <Mentions
    :options="options"
    placeholder="Type @ to mention someone"
    @search="(value) => (result = value ?? '')"
  />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## prefix

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions :options="options" placeholder="@aurora" :prefix="['@', '#']" />
</template>
```

## split

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions :options="options" placeholder="Type @ to mention someone" split=", " />
</template>
```

## filterOption

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions
    :options="options"
    placeholder="Type @ to mention someone"
    :filterOption="(query, option) => option.value.toLowerCase().startsWith(query.toLowerCase())"
  />
</template>
```

## notFoundContent

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions
    :options="[]"
    placeholder="Type @ to mention someone"
    notFoundContent="No matching studios"
  />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Mentions } from 'atelier-ui-vue/mentions';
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
  <Mentions :options="options" placeholder="@aurora" :size="choices[choice]" />
</template>
```

## status

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Mentions } from 'atelier-ui-vue/mentions';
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
  <Mentions :options="options" placeholder="@aurora" :status="choices[choice]" />
</template>
```

## label

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions :options="options" placeholder="@aurora" label="Workspace" />
</template>
```

## hint

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions :options="options" placeholder="@aurora" hint="Use a short name" />
</template>
```

## error

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions :options="options" placeholder="@aurora" error="A project name is required" />
</template>
```

## autoSize

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions :options="options" placeholder="@aurora" :autoSize="{ minRows: 2, maxRows: 5 }" />
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Mentions } from 'atelier-ui-vue/mentions';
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
  <Mentions :options="options" placeholder="Type @ to mention someone" :placement="choices[choice]" />
</template>
```

## popupClassName

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions :options="options" placeholder="Type @ to mention someone" popupClassName="studio-popup" />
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
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions
    :options="options"
    placeholder="Type @ to mention someone"
    :popupStyle="{ border: '2px solid rebeccapurple' }"
  />
</template>
```

## #option

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions :options="options" placeholder="Type @ to mention someone">
    <template #option="{ option }">
      <strong>✦ {{ option.label }}</strong>
    </template>
  </Mentions>
</template>
```

## placeholder

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions :options="options" placeholder="Aurora Studio" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { Mentions } from 'atelier-ui-vue/mentions';
const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];
</script>

<template>
  <Mentions :options="options" placeholder="@aurora" disabled />
</template>
```

## open

```vue
<script setup lang="ts">
import { Mentions as AtMentions } from 'atelier-ui-vue/mentions';
</script>

<template>
  <AtMentions :options="['Alex', 'Sam']" placeholder="@" open defaultValue="@" />
</template>
```

## defaultOpen

```vue
<script setup lang="ts">
import { Mentions as AtMentions } from 'atelier-ui-vue/mentions';
</script>

<template>
  <AtMentions :options="['Alex', 'Sam']" placeholder="@" defaultOpen />
</template>
```

## allowClear

```vue
<script setup lang="ts">
import { Mentions as AtMentions } from 'atelier-ui-vue/mentions';
</script>

<template>
  <AtMentions :options="['Alex', 'Sam']" placeholder="@" allowClear defaultValue="Hello @Alex" />
</template>
```

## id

```vue
<script setup lang="ts">
import { Mentions as AtMentions } from 'atelier-ui-vue/mentions';
</script>

<template>
  <label for="studio-field">Focus project field</label>
  <AtMentions :options="['Alex', 'Sam']" placeholder="@" id="studio-field" />
</template>
```

## rows

```vue
<script setup lang="ts">
import { Mentions as AtMentions } from 'atelier-ui-vue/mentions';
</script>

<template>
  <AtMentions :options="['Alex', 'Sam']" placeholder="@" :rows="5" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Mentions as AtMentions } from 'atelier-ui-vue/mentions';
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
  <AtMentions :options="['Alex', 'Sam']" placeholder="@" @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## #empty

```vue
<script setup lang="ts">
import { Mentions as AtMentions } from 'atelier-ui-vue/mentions';
</script>

<template>
  <AtMentions placeholder="@" :options="[]" defaultValue="@" open>
    <template #empty><strong>No matching projects</strong></template>
  </AtMentions>
</template>
```
