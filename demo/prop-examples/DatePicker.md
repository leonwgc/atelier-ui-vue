# DatePicker

## label

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
</script>

<template>
  <DatePicker label="Workspace" />
</template>
```

## hint

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
</script>

<template>
  <DatePicker label="Project" hint="Use a short name" />
</template>
```

## error

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
</script>

<template>
  <DatePicker label="Project" error="A project name is required" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { DatePicker } from 'atelier-ui-vue/date-picker';
const value = ref('2026-05-12');
</script>

<template>
  <DatePicker label="Project" @change="(event) => (value = event)" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
</script>

<template>
  <DatePicker label="Project" defaultValue="2026-05-12" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { DatePicker } from 'atelier-ui-vue/date-picker';
const result = ref('');
</script>

<template>
  <DatePicker label="Project" @change="(event) => (result = event)" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## min

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
</script>

<template>
  <DatePicker label="Project" min="2026-01-01" />
</template>
```

## max

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
</script>

<template>
  <DatePicker label="Project" max="2026-12-31" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
</script>

<template>
  <DatePicker label="Project" disabled />
</template>
```

## picker

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { DatePicker } from 'atelier-ui-vue/date-picker';
const choices = ['month', 'date', 'week', 'datetime-local'] as const;
const index = ref(0);
</script>

<template>
  <Select
    label="picker"
    class="prop-demo__choice"
    size="sm"
    :options="choices.map((item, i) => ({ value: String(i), label: item }))"
    :modelValue="String(index)"
    @change="(value) => (index = Number(value))"
  />
  <DatePicker :key="choices[index]" label="Release date" :picker="choices[index]" />
</template>
```

## id

```vue
<script setup lang="ts">
import { DatePicker as AtDatePicker } from 'atelier-ui-vue/date-picker';
</script>

<template>
  <label for="studio-field">Focus project field</label>
  <AtDatePicker label="Delivery" defaultValue="2025-04-03" id="studio-field" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { DatePicker as AtDatePicker } from 'atelier-ui-vue/date-picker';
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
  <AtDatePicker label="Delivery" defaultValue="2025-04-03" @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## #label

```vue
<script setup lang="ts">
import { DatePicker as AtDatePicker } from 'atelier-ui-vue/date-picker';
</script>

<template>
  <AtDatePicker label="Delivery" defaultValue="2025-04-03">
    <template #label><strong>Project</strong></template>
  </AtDatePicker>
</template>
```
