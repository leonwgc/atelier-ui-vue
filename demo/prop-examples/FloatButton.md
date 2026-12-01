# FloatButton

## icon

```vue
<script setup lang="ts">
import { FloatButton } from 'atelier-ui-vue/float-button';
</script>

<template>
  <FloatButton inline tooltip="Studio" icon="✦" />
</template>
```

## description

```vue
<script setup lang="ts">
import { FloatButton } from 'atelier-ui-vue/float-button';
</script>

<template>
  <FloatButton inline tooltip="Studio" description="Aurora Studio" />
</template>
```

## shape

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { FloatButton } from 'atelier-ui-vue/float-button';
const choices = ['square', 'circle'] as const;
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
  <FloatButton inline tooltip="Studio" :shape="choices[choice]" />
</template>
```

## type

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { FloatButton } from 'atelier-ui-vue/float-button';
const choices = ['primary', 'default'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="type"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <FloatButton inline tooltip="Studio" :type="choices[choice]" />
</template>
```

## htmlType

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Input } from 'atelier-ui-vue/input';
import { FloatButton } from 'atelier-ui-vue/float-button';
const studio = ref('Aurora');
const choices = ['reset', 'submit', 'button'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="htmlType"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <form @reset="() => (studio = 'Aurora')" @submit="(event) => event.preventDefault()">
    <Input label="Studio" :modelValue="studio" @change="(event) => (studio = event)" />
    <FloatButton inline tooltip="Studio" description="Reset" :htmlType="choices[choice]" />
  </form>
</template>
```

## tooltip

```vue
<script setup lang="ts">
import { FloatButton } from 'atelier-ui-vue/float-button';
</script>

<template>
  <FloatButton inline tooltip="Studio settings" />
</template>
```

## href

```vue
<script setup lang="ts">
import { FloatButton } from 'atelier-ui-vue/float-button';
</script>

<template>
  <FloatButton inline tooltip="Studio" href="https://example.com/" />
</template>
```

## target

```vue
<script setup lang="ts">
import { FloatButton } from 'atelier-ui-vue/float-button';
</script>

<template>
  <FloatButton inline tooltip="Studio" href="https://example.com/" target="_blank" />
</template>
```

## badge

```vue
<script setup lang="ts">
import { FloatButton } from 'atelier-ui-vue/float-button';
</script>

<template>
  <FloatButton inline tooltip="Studio" :badge="{ count: 3 }" />
</template>
```

## inline

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { FloatButton } from 'atelier-ui-vue/float-button';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">inline</Checkbox>
  <FloatButton :inline="enabled" tooltip="Studio" />
</template>
```

## onClick

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { FloatButton } from 'atelier-ui-vue/float-button';
const result = ref('');
</script>

<template>
  <FloatButton inline tooltip="Studio" @click="() => (result = 'onClick')" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## #icon

```vue
<script setup lang="ts">
import { FloatButton as AtFloatButton } from 'atelier-ui-vue/float-button';
</script>

<template>
  <AtFloatButton description="Add" type="primary">
    <template #icon><strong>✦</strong></template>
  </AtFloatButton>
</template>
```

## #default

```vue
<script setup lang="ts">
import { FloatButton as AtFloatButton } from 'atelier-ui-vue/float-button';
</script>

<template>
  <AtFloatButton description="Add" type="primary">
    <template #default><strong>Aurora Studio</strong></template>
  </AtFloatButton>
</template>
```

## #description

```vue
<script setup lang="ts">
import { FloatButton as AtFloatButton } from 'atelier-ui-vue/float-button';
</script>

<template>
  <AtFloatButton description="Add" type="primary">
    <template #description><strong>Notes and drawings</strong></template>
  </AtFloatButton>
</template>
```
