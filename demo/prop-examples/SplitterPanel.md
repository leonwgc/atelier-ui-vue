# SplitterPanel

## size

```vue
<script setup lang="ts">
import { SplitterPanel, Splitter } from 'atelier-ui-vue/splitter';
</script>

<template>
  <Splitter>
    <SplitterPanel size="35%">Aurora Studio</SplitterPanel>
    <SplitterPanel>Orion</SplitterPanel>
  </Splitter>
</template>
```

## defaultSize

```vue
<script setup lang="ts">
import { SplitterPanel, Splitter } from 'atelier-ui-vue/splitter';
</script>

<template>
  <Splitter>
    <SplitterPanel defaultSize="30%">Aurora Studio</SplitterPanel>
    <SplitterPanel>Orion</SplitterPanel>
  </Splitter>
</template>
```

## min

```vue
<script setup lang="ts">
import { SplitterPanel, Splitter } from 'atelier-ui-vue/splitter';
</script>

<template>
  <Splitter>
    <SplitterPanel min="30%">Aurora Studio</SplitterPanel>
    <SplitterPanel>Orion</SplitterPanel>
  </Splitter>
</template>
```

## max

```vue
<script setup lang="ts">
import { SplitterPanel, Splitter } from 'atelier-ui-vue/splitter';
</script>

<template>
  <Splitter>
    <SplitterPanel max="65%">Aurora Studio</SplitterPanel>
    <SplitterPanel>Orion</SplitterPanel>
  </Splitter>
</template>
```

## resizable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { SplitterPanel, Splitter } from 'atelier-ui-vue/splitter';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">resizable</Checkbox>
  <Splitter>
    <SplitterPanel :resizable="enabled">Aurora Studio</SplitterPanel>
    <SplitterPanel>Orion</SplitterPanel>
  </Splitter>
</template>
```

## collapsible

```vue
<script setup lang="ts">
import { SplitterPanel, Splitter } from 'atelier-ui-vue/splitter';
</script>

<template>
  <Splitter>
    <SplitterPanel collapsible>Aurora Studio</SplitterPanel>
    <SplitterPanel>Orion</SplitterPanel>
  </Splitter>
</template>
```

## #default

```vue
<script setup lang="ts">
import { SplitterPanel, Splitter } from 'atelier-ui-vue/splitter';
</script>

<template>
  <Splitter>
    <SplitterPanel><strong>Aurora Studio</strong></SplitterPanel>
    <SplitterPanel>Orion</SplitterPanel>
  </Splitter>
</template>
```
