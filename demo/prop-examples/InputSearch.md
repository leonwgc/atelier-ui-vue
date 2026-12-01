# InputSearch

## onSearch

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { InputSearch } from 'atelier-ui-vue/input-search';
const query = ref('');
</script>

<template>
  <InputSearch label="Search projects" @search="query = $event" />
  <output aria-live="polite">{{ query || '—' }}</output>
</template>
```

## buttonLabel

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { InputSearch } from 'atelier-ui-vue/input-search';
const query = ref('');
</script>

<template>
  <InputSearch label="Search projects" buttonLabel="Find" @search="query = $event" />
  <output aria-live="polite">{{ query || '—' }}</output>
</template>
```

## loading

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { InputSearch } from 'atelier-ui-vue/input-search';
const loading = ref(false);
</script>

<template>
  <Checkbox :checked="loading" @change="(event) => (loading = event)">loading</Checkbox>
  <InputSearch label="Search projects" :loading="loading" @search="() => (loading = true)" />
</template>
```

## variant

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { InputSearch } from 'atelier-ui-vue/input-search';
const choices = ['outlined', 'filled', 'borderless', 'underlined'] as const;
const index = ref(0);
</script>

<template>
  <Select
    label="variant"
    class="prop-demo__choice"
    size="sm"
    :options="choices.map((item, i) => ({ value: String(i), label: item }))"
    :modelValue="String(index)"
    @change="(value) => (index = Number(value))"
  />
  <InputSearch label="Search members" :variant="choices[index]" />
</template>
```

## showCount

```vue
<script setup lang="ts">
import { InputSearch } from 'atelier-ui-vue/input-search';
</script>

<template>
  <InputSearch label="Search members" showCount :maxLength="32" />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { InputSearch } from 'atelier-ui-vue/input-search';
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
  <InputSearch label="Project" :size="choices[choice]" />
</template>
```

## label

```vue
<script setup lang="ts">
import { InputSearch } from 'atelier-ui-vue/input-search';
</script>

<template>
  <InputSearch label="Workspace" />
</template>
```

## hint

```vue
<script setup lang="ts">
import { InputSearch } from 'atelier-ui-vue/input-search';
</script>

<template>
  <InputSearch label="Project" hint="Use a short name" />
</template>
```

## error

```vue
<script setup lang="ts">
import { InputSearch } from 'atelier-ui-vue/input-search';
</script>

<template>
  <InputSearch label="Project" error="A project name is required" />
</template>
```

## prefix

```vue
<script setup lang="ts">
import { InputSearch } from 'atelier-ui-vue/input-search';
</script>

<template>
  <InputSearch label="Project" prefix="@" />
</template>
```

## suffix

```vue
<script setup lang="ts">
import { InputSearch } from 'atelier-ui-vue/input-search';
</script>

<template>
  <InputSearch label="Project" suffix="USD" />
</template>
```

## clearable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { InputSearch } from 'atelier-ui-vue/input-search';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">clearable</Checkbox>
  <InputSearch label="Project" defaultValue="Aurora" :clearable="enabled" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { InputSearch } from 'atelier-ui-vue/input-search';
const value = ref('Aurora');
</script>

<template>
  <InputSearch label="Project" @change="(event) => (value = event)" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { InputSearch } from 'atelier-ui-vue/input-search';
</script>

<template>
  <InputSearch label="Project" defaultValue="Aurora" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { InputSearch } from 'atelier-ui-vue/input-search';
const result = ref('');
</script>

<template>
  <InputSearch label="Project" @change="(event) => (result = event)" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { InputSearch } from 'atelier-ui-vue/input-search';
</script>

<template>
  <InputSearch label="Project" disabled />
</template>
```

## maxLength

```vue
<script setup lang="ts">
import { InputSearch } from 'atelier-ui-vue/input-search';
</script>

<template>
  <InputSearch label="Project" :maxLength="8" />
</template>
```

## maxlength

```vue
<script setup lang="ts">
import { InputSearch as AtInputSearch } from 'atelier-ui-vue/input-search';
</script>

<template>
  <AtInputSearch defaultValue="Canvas" buttonLabel="Search" :maxlength="12" showCount />
</template>
```

## id

```vue
<script setup lang="ts">
import { InputSearch as AtInputSearch } from 'atelier-ui-vue/input-search';
</script>

<template>
  <label for="studio-field">Focus project field</label>
  <AtInputSearch defaultValue="Canvas" buttonLabel="Search" id="studio-field" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { InputSearch as AtInputSearch } from 'atelier-ui-vue/input-search';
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
  <AtInputSearch defaultValue="Canvas" buttonLabel="Search" @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## #prefix

```vue
<script setup lang="ts">
import { InputSearch as AtInputSearch } from 'atelier-ui-vue/input-search';
</script>

<template>
  <AtInputSearch defaultValue="Canvas" buttonLabel="Search">
    <template #prefix><strong>$</strong></template>
  </AtInputSearch>
</template>
```

## #suffix

```vue
<script setup lang="ts">
import { InputSearch as AtInputSearch } from 'atelier-ui-vue/input-search';
</script>

<template>
  <AtInputSearch defaultValue="Canvas" buttonLabel="Search">
    <template #suffix><strong>USD</strong></template>
  </AtInputSearch>
</template>
```
