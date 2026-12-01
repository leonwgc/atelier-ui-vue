# Checkbox

## #default

```vue
<script setup lang="ts">
import { Checkbox } from 'atelier-ui-vue/checkbox';
</script>

<template>
  <Checkbox><strong>Subscribe</strong></Checkbox>
</template>
```

## checked

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
const value = ref(true);
</script>

<template>
  <Checkbox @change="(event) => (value = event)" :checked="value">Aurora Studio</Checkbox>
</template>
```

## defaultChecked

```vue
<script setup lang="ts">
import { Checkbox } from 'atelier-ui-vue/checkbox';
</script>

<template>
  <Checkbox defaultChecked>Aurora Studio</Checkbox>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
const disabled = ref(true);
</script>
<template>
  <Checkbox v-model="disabled">Disable project selection</Checkbox>
  <Checkbox :disabled="disabled">Aurora Studio</Checkbox>
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
const result = ref('');
</script>

<template>
  <Checkbox @change="(event) => (result = String(event))">Aurora Studio</Checkbox>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## indeterminate

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
const partial = ref(true);
</script>

<template>
  <Checkbox :indeterminate="partial" @change="() => (partial = false)">Select all</Checkbox>
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
const value = ref(true);
</script>

<template>
  <Checkbox @change="(event) => (value = event)" :modelValue="value">Aurora Studio</Checkbox>
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Checkbox as AtCheckbox } from 'atelier-ui-vue/checkbox';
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
  <AtCheckbox indeterminate @update:modelValue="record">Include sketches</AtCheckbox>
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:checked

```vue
<script setup lang="ts">
import { Checkbox as AtCheckbox } from 'atelier-ui-vue/checkbox';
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
  <AtCheckbox indeterminate @update:checked="record">Include sketches</AtCheckbox>
  <output aria-live="polite">update:checked × {{ eventCount }} {{ payload }}</output>
</template>
```
