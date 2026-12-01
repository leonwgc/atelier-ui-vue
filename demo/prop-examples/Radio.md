# Radio

## #default

```vue
<script setup lang="ts">
import { Radio } from 'atelier-ui-vue/radio';
</script>

<template>
  <Radio><strong>Aurora Studio</strong></Radio>
</template>
```

## checked

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Radio } from 'atelier-ui-vue/radio';
const value = ref(true);
</script>

<template>
  <Button type="button" @click="() => (value = false)">Reset</Button>
  <Radio @change="(event) => (value = event)" :checked="value">Aurora Studio</Radio>
</template>
```

## defaultChecked

```vue
<script setup lang="ts">
import { Radio } from 'atelier-ui-vue/radio';
</script>

<template>
  <Radio defaultChecked>Aurora Studio</Radio>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { Radio } from 'atelier-ui-vue/radio';
</script>

<template>
  <Radio disabled>Aurora Studio</Radio>
</template>
```

## name

```vue
<script setup lang="ts">
import { Radio } from 'atelier-ui-vue/radio';
</script>

<template>
  <Radio name="studio">Aurora Studio</Radio>
  <Radio name="studio">Orion</Radio>
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Radio } from 'atelier-ui-vue/radio';
const result = ref('');
</script>

<template>
  <Radio @change="(event) => (result = String(event))">Aurora Studio</Radio>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Radio } from 'atelier-ui-vue/radio';
const value = ref(true);
</script>

<template>
  <Button type="button" @click="() => (value = false)">Reset</Button>
  <Radio @change="(event) => (value = event)" :modelValue="value">Aurora Studio</Radio>
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Radio as AtRadio } from 'atelier-ui-vue/radio';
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
  <AtRadio defaultChecked @update:modelValue="record">Canvas</AtRadio>
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:checked

```vue
<script setup lang="ts">
import { Radio as AtRadio } from 'atelier-ui-vue/radio';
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
  <AtRadio defaultChecked @update:checked="record">Canvas</AtRadio>
  <output aria-live="polite">update:checked × {{ eventCount }} {{ payload }}</output>
</template>
```
