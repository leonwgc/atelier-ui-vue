# InputNumber

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { InputNumber } from 'atelier-ui-vue/input-number';
const value = ref<number | null>(24);
</script>

<template>
  <InputNumber label="Seats" @change="value = $event" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber :defaultValue="24" label="Seats" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { InputNumber } from 'atelier-ui-vue/input-number';
const result = ref('');
</script>

<template>
  <InputNumber :defaultValue="12" label="Seats" @change="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## min

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber :defaultValue="12" label="Seats" :min="5" />
</template>
```

## max

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber :defaultValue="12" label="Seats" :max="50" />
</template>
```

## step

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber :defaultValue="12" label="Seats" :step="5" />
</template>
```

## precision

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber :defaultValue="12" label="Seats" :precision="2" />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { InputNumber } from 'atelier-ui-vue/input-number';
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
  <InputNumber :defaultValue="12" label="Seats" :size="choices[choice]" />
</template>
```

## status

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { InputNumber } from 'atelier-ui-vue/input-number';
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
  <InputNumber :defaultValue="12" label="Seats" :status="choices[choice]" />
</template>
```

## label

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber :defaultValue="12" label="Workspace" />
</template>
```

## hint

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber :defaultValue="12" label="Seats" hint="Use a short name" />
</template>
```

## error

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber :defaultValue="12" label="Seats" error="A project name is required" />
</template>
```

## prefix

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber :defaultValue="12" label="Seats" prefix="@" />
</template>
```

## suffix

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber :defaultValue="12" label="Seats" suffix="USD" />
</template>
```

## controls

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { InputNumber } from 'atelier-ui-vue/input-number';
const choices = ['inline', 'stacked', false] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="controls"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <InputNumber :defaultValue="12" label="Seats" :controls="choices[choice]" />
</template>
```

## keyboard

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { InputNumber } from 'atelier-ui-vue/input-number';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">keyboard</Checkbox>
  <InputNumber :defaultValue="12" label="Seats" :keyboard="enabled" />
</template>
```

## formatter

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber :defaultValue="12" label="Seats" :formatter="(value) => `$ ${value}`" />
</template>
```

## parser

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber
    :defaultValue="12"
    label="Seats"
    :parser="(text) => Number(text.replace(/[^0-9.]/g, ''))"
  />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber :defaultValue="12" label="Seats" disabled />
</template>
```

## placeholder

```vue
<script setup lang="ts">
import { InputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <InputNumber label="Seats" placeholder="Aurora Studio" />
</template>
```

## id

```vue
<script setup lang="ts">
import { InputNumber as AtInputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <label for="studio-field">Focus project field</label>
  <AtInputNumber label="Copies" :step="2" :min="0" :max="20" :defaultValue="4" id="studio-field" />
</template>
```

## readonly

```vue
<script setup lang="ts">
import { InputNumber as AtInputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <AtInputNumber label="Copies" :step="2" :min="0" :max="20" :defaultValue="4" readonly />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { InputNumber as AtInputNumber } from 'atelier-ui-vue/input-number';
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
  <AtInputNumber
    label="Copies"
    :step="2"
    :min="0"
    :max="20"
    :defaultValue="4"
    @update:modelValue="record"
  />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## #prefix

```vue
<script setup lang="ts">
import { InputNumber as AtInputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <AtInputNumber label="Copies" :step="2" :min="0" :max="20" :defaultValue="4">
    <template #prefix><strong>$</strong></template>
  </AtInputNumber>
</template>
```

## #suffix

```vue
<script setup lang="ts">
import { InputNumber as AtInputNumber } from 'atelier-ui-vue/input-number';
</script>

<template>
  <AtInputNumber label="Copies" :step="2" :min="0" :max="20" :defaultValue="4">
    <template #suffix><strong>USD</strong></template>
  </AtInputNumber>
</template>
```
