# Spin

## spinning

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Spin } from 'atelier-ui-vue/spin';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">spinning</Checkbox>
  <Spin :spinning="enabled">Aurora Studio</Spin>
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Spin } from 'atelier-ui-vue/spin';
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
  <Spin :size="choices[choice]">Aurora Studio</Spin>
</template>
```

## tip

```vue
<script setup lang="ts">
import { Spin } from 'atelier-ui-vue/spin';
</script>

<template>
  <Spin tip="Loading projects…">Aurora Studio</Spin>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Spin } from 'atelier-ui-vue/spin';
</script>

<template>
  <Spin><p>Loading workspace…</p></Spin>
</template>
```

## #tip

```vue
<script setup lang="ts">
import { Spin as AtSpin } from 'atelier-ui-vue/spin';
</script>

<template>
  <AtSpin tip="Loading" spinning>
    <template #tip><strong>Loading your draft…</strong></template>
  </AtSpin>
</template>
```
