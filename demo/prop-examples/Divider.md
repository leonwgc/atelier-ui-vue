# Divider

## orientation

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Divider } from 'atelier-ui-vue/divider';
const choices = ['vertical', 'horizontal'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="orientation"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <div>
    Aurora
    <Divider :orientation="choices[choice]">Studio</Divider>
    Orion
  </div>
</template>
```

## dashed

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Divider } from 'atelier-ui-vue/divider';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">dashed</Checkbox>
  <Divider :dashed="enabled">Studio</Divider>
</template>
```

## plain

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Divider } from 'atelier-ui-vue/divider';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">plain</Checkbox>
  <Divider :plain="enabled">Studio</Divider>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Divider } from 'atelier-ui-vue/divider';
</script>

<template>
  <Divider><strong>Aurora Studio</strong></Divider>
</template>
```
