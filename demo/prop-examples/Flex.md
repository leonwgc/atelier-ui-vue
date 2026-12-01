# Flex

## vertical

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Flex } from 'atelier-ui-vue/flex';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">vertical</Checkbox>
  <Flex :vertical="enabled">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Flex>
</template>
```

## gap

```vue
<script setup lang="ts">
import { Flex } from 'atelier-ui-vue/flex';
</script>

<template>
  <Flex :gap="24">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Flex>
</template>
```

## align

```vue
<script setup lang="ts">
import { Flex } from 'atelier-ui-vue/flex';
</script>

<template>
  <Flex :style="{ minHeight: 80 }" align="flex-end">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Flex>
</template>
```

## justify

```vue
<script setup lang="ts">
import { Flex } from 'atelier-ui-vue/flex';
</script>

<template>
  <Flex justify="space-between">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Flex>
</template>
```

## wrap

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Flex } from 'atelier-ui-vue/flex';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">wrap</Checkbox>
  <div :style="{ maxWidth: 100 }">
    <Flex :wrap="enabled">
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Flex>
  </div>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Flex } from 'atelier-ui-vue/flex';
</script>

<template>
  <Flex><strong>Aurora Studio</strong></Flex>
</template>
```
