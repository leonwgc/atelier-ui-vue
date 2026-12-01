# Progress

## percent

```vue
<script setup lang="ts">
import { Progress } from 'atelier-ui-vue/progress';
</script>

<template>
  <Progress :percent="82" />
</template>
```

## status

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Progress } from 'atelier-ui-vue/progress';
const choices = ['success', 'normal', 'active', 'exception'] as const;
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
  <Progress :percent="65" :status="choices[choice]" />
</template>
```

## showInfo

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Progress } from 'atelier-ui-vue/progress';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showInfo</Checkbox>
  <Progress :percent="65" :showInfo="enabled" />
</template>
```

## strokeColor

```vue
<script setup lang="ts">
import { Progress } from 'atelier-ui-vue/progress';
</script>

<template>
  <Progress :percent="65" strokeColor="#27816a" />
</template>
```

## label

```vue
<script setup lang="ts">
import { Progress } from 'atelier-ui-vue/progress';
</script>

<template>
  <Progress :percent="65" label="Build progress" />
</template>
```

## type

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Progress } from 'atelier-ui-vue/progress';
const shapes = ['circle', 'dashboard', 'line'] as const;
const index = ref(0);
</script>

<template>
  <Select
    size="sm"
    label="type"
    class="prop-demo__choice"
    :modelValue="String(index)"
    :options="shapes.map((label, i) => ({ label, value: String(i) }))"
    @change="(value) => (index = Number(value))"
  />
  <Progress :percent="72" :type="shapes[index]" />
</template>
```

## #label

```vue
<script setup lang="ts">
import { Progress as AtProgress } from 'atelier-ui-vue/progress';
</script>

<template>
  <AtProgress :percent="64">
    <template #label><strong>Project</strong></template>
  </AtProgress>
</template>
```
