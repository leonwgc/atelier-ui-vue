# Statistic

## title

```vue
<script setup lang="ts">
import { Statistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <Statistic :value="1284.75" title="Project settings" />
</template>
```

## value

```vue
<script setup lang="ts">
import { Statistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <Statistic :value="9248.5" />
</template>
```

## precision

```vue
<script setup lang="ts">
import { Statistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <Statistic :value="1284.75" :precision="2" />
</template>
```

## groupSeparator

```vue
<script setup lang="ts">
import { Statistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <Statistic :value="1284.75" groupSeparator=" " />
</template>
```

## decimalSeparator

```vue
<script setup lang="ts">
import { Statistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <Statistic :value="1284.75" :precision="2" decimalSeparator="," />
</template>
```

## prefix

```vue
<script setup lang="ts">
import { Statistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <Statistic :value="1284.75" prefix="€" />
</template>
```

## suffix

```vue
<script setup lang="ts">
import { Statistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <Statistic :value="1284.75" suffix=" / mo" />
</template>
```

## formatter

```vue
<script setup lang="ts">
import { Statistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <Statistic :value="1284.75" :formatter="(value) => `$ ${value}`" />
</template>
```

## loading

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Statistic } from 'atelier-ui-vue/statistic';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">loading</Checkbox>
  <Statistic :value="1284.75" :loading="enabled" />
</template>
```

## valueStyle

```vue
<script setup lang="ts">
import { Statistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <Statistic :value="1284.75" :valueStyle="{ color: 'rebeccapurple', fontWeight: 700 }" />
</template>
```

## trend

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Statistic } from 'atelier-ui-vue/statistic';
const choices = ['up', 'down'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="trend"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Statistic :value="1284.75" :trend="choices[choice]" />
</template>
```

## trendLabel

```vue
<script setup lang="ts">
import { Statistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <Statistic :value="1284.75" trend="up" trendLabel="+12%" />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Statistic } from 'atelier-ui-vue/statistic';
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
  <Statistic :value="1284.75" :size="choices[choice]" />
</template>
```

## #title

```vue
<script setup lang="ts">
import { Statistic as AtStatistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <AtStatistic :value="1234.5" title="Inventory" :precision="2" trend="up">
    <template #title><strong>Project settings</strong></template>
  </AtStatistic>
</template>
```

## #prefix

```vue
<script setup lang="ts">
import { Statistic as AtStatistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <AtStatistic :value="1234.5" title="Inventory" :precision="2" trend="up">
    <template #prefix><strong>$</strong></template>
  </AtStatistic>
</template>
```

## #value

```vue
<script setup lang="ts">
import { Statistic as AtStatistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <AtStatistic :value="1234.5" title="Inventory" :precision="2" trend="up">
    <template #value="{ value }">
      <strong>{{ value }} USD</strong>
    </template>
  </AtStatistic>
</template>
```

## #suffix

```vue
<script setup lang="ts">
import { Statistic as AtStatistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <AtStatistic :value="1234.5" title="Inventory" :precision="2" trend="up">
    <template #suffix><strong>USD</strong></template>
  </AtStatistic>
</template>
```

## #trendLabel

```vue
<script setup lang="ts">
import { Statistic as AtStatistic } from 'atelier-ui-vue/statistic';
</script>

<template>
  <AtStatistic :value="1234.5" title="Inventory" :precision="2" trend="up">
    <template #trendLabel><strong>Since last month</strong></template>
  </AtStatistic>
</template>
```
