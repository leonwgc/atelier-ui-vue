# Input

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Input } from 'atelier-ui-vue/input';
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
  <Input label="Project" :size="choices[choice]" />
</template>
```

## label

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
</script>

<template>
  <Input label="Workspace" />
</template>
```

## hint

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
</script>

<template>
  <Input label="Project" hint="Use a short name" />
</template>
```

## error

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
</script>

<template>
  <Input label="Project" error="A project name is required" />
</template>
```

## prefix

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
</script>

<template>
  <Input label="Project" prefix="@" />
</template>
```

## suffix

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
</script>

<template>
  <Input label="Project" suffix="USD" />
</template>
```

## clearable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Input } from 'atelier-ui-vue/input';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">clearable</Checkbox>
  <Input label="Project" defaultValue="Aurora" :clearable="enabled" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Input } from 'atelier-ui-vue/input';
const value = ref('Aurora');
</script>

<template>
  <Input label="Project" @change="(event) => (value = event)" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
</script>

<template>
  <Input label="Project" defaultValue="Aurora" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Input } from 'atelier-ui-vue/input';
const result = ref('');
</script>

<template>
  <Input label="Project" @change="(event) => (result = event)" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## placeholder

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
</script>

<template>
  <Input label="Project" placeholder="Aurora Studio" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
</script>

<template>
  <Input label="Project" disabled />
</template>
```

## readOnly

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
</script>

<template>
  <Input label="Project" readOnly />
</template>
```

## maxLength

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
</script>

<template>
  <Input label="Project" :maxLength="8" />
</template>
```

## type

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
</script>

<template>
  <Input label="Project" type="password" />
</template>
```

## variant

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Input } from 'atelier-ui-vue/input';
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
  <Input label="Project name" :variant="choices[index]" />
</template>
```

## showCount

```vue
<script setup lang="ts">
import { Input } from 'atelier-ui-vue/input';
</script>

<template>
  <Input label="Project name" showCount :maxLength="32" />
</template>
```

## maxlength

```vue
<script setup lang="ts">
import { Input as AtInput } from 'atelier-ui-vue/input';
</script>

<template>
  <AtInput
    label="Project"
    hint="Project name"
    placeholder="Untitled"
    defaultValue="Atelier"
    clearable
    :maxlength="12"
    showCount
  />
</template>
```

## id

```vue
<script setup lang="ts">
import { Input as AtInput } from 'atelier-ui-vue/input';
</script>

<template>
  <label for="studio-field">Focus project field</label>
  <AtInput
    label="Project"
    hint="Project name"
    placeholder="Untitled"
    defaultValue="Atelier"
    clearable
    showCount
    id="studio-field"
  />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Input as AtInput } from 'atelier-ui-vue/input';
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
  <AtInput
    label="Project"
    hint="Project name"
    placeholder="Untitled"
    defaultValue="Atelier"
    clearable
    showCount
    @update:modelValue="record"
  />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## #prefix

```vue
<script setup lang="ts">
import { Input as AtInput } from 'atelier-ui-vue/input';
</script>

<template>
  <AtInput
    label="Project"
    hint="Project name"
    placeholder="Untitled"
    defaultValue="Atelier"
    clearable
    showCount
  >
    <template #prefix><strong>$</strong></template>
  </AtInput>
</template>
```

## #suffix

```vue
<script setup lang="ts">
import { Input as AtInput } from 'atelier-ui-vue/input';
</script>

<template>
  <AtInput
    label="Project"
    hint="Project name"
    placeholder="Untitled"
    defaultValue="Atelier"
    clearable
    showCount
  >
    <template #suffix><strong>USD</strong></template>
  </AtInput>
</template>
```
