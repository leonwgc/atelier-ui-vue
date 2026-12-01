# Splitter

## layout

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Splitter, SplitterPanel } from 'atelier-ui-vue/splitter';
const choices = ['vertical', 'horizontal'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="layout"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Splitter :layout="choices[choice]">
    <SplitterPanel>Aurora</SplitterPanel>
    <SplitterPanel>Orion</SplitterPanel>
  </Splitter>
</template>
```

## onResizeStart

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Splitter, SplitterPanel } from 'atelier-ui-vue/splitter';
const result = ref('');
</script>

<template>
  <Splitter @resizeStart="(value) => (result = JSON.stringify(value))">
    <SplitterPanel>Aurora</SplitterPanel>
    <SplitterPanel>Orion</SplitterPanel>
  </Splitter>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onResize

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Splitter, SplitterPanel } from 'atelier-ui-vue/splitter';
const result = ref('');
</script>

<template>
  <Splitter @resize="(value) => (result = JSON.stringify(value))">
    <SplitterPanel>Aurora</SplitterPanel>
    <SplitterPanel>Orion</SplitterPanel>
  </Splitter>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onResizeEnd

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Splitter, SplitterPanel } from 'atelier-ui-vue/splitter';
const result = ref('');
</script>

<template>
  <Splitter @resizeEnd="(value) => (result = JSON.stringify(value))">
    <SplitterPanel>Aurora</SplitterPanel>
    <SplitterPanel>Orion</SplitterPanel>
  </Splitter>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## lazy

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Splitter, SplitterPanel } from 'atelier-ui-vue/splitter';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">lazy</Checkbox>
  <Splitter :lazy="enabled">
    <SplitterPanel>Aurora</SplitterPanel>
    <SplitterPanel>Orion</SplitterPanel>
  </Splitter>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Splitter } from 'atelier-ui-vue/splitter';
</script>

<template>
  <Splitter><strong>Aurora Studio</strong></Splitter>
</template>
```
