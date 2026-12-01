# Space

## size

```vue
<script setup lang="ts">
import { Space } from 'atelier-ui-vue/space';
</script>

<template>
  <Space :size="24">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Space>
</template>
```

## direction

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Space } from 'atelier-ui-vue/space';
const choices = ['vertical', 'horizontal'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="direction"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Space :direction="choices[choice]">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Space>
</template>
```

## wrap

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Space } from 'atelier-ui-vue/space';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">wrap</Checkbox>
  <div :style="{ maxWidth: 100 }">
    <Space :wrap="enabled">
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Space>
  </div>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Space } from 'atelier-ui-vue/space';
</script>

<template>
  <Space><strong>Aurora Studio</strong></Space>
</template>
```

## class

```vue
<script setup lang="ts">
import { Space } from 'atelier-ui-vue/space';
</script>

<template>
  <Space class="studio-accent">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Space>
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## separator

```vue
<script setup lang="ts">
import { Space } from 'atelier-ui-vue/space';
</script>

<template>
  <Space separator="·">
    <span>Engineering</span>
    <span>Design</span>
    <span>Support</span>
  </Space>
</template>
```

## #separator

```vue
<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Space as AtSpace } from 'atelier-ui-vue/space';
</script>

<template>
  <AtSpace>
    <template #default>
      <AtButton>Canvas</AtButton>
      <AtButton>Paper</AtButton>
    </template>
    <template #separator><strong>→</strong></template>
  </AtSpace>
</template>
```
