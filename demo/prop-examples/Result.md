# Result

## status

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Result } from 'atelier-ui-vue/result';
const choices = ['success', 'error', 'warning', 'info', '404', '500'] as const;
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
  <Result title="Published" :status="choices[choice]" />
</template>
```

## title

```vue
<script setup lang="ts">
import { Result } from 'atelier-ui-vue/result';
</script>

<template>
  <Result title="Project settings" />
</template>
```

## subTitle

```vue
<script setup lang="ts">
import { Result } from 'atelier-ui-vue/result';
</script>

<template>
  <Result title="Published" subTitle="Your changes are live" />
</template>
```

## extra

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Result } from 'atelier-ui-vue/result';
</script>

<template>
  <Result extra="See the project dashboard" title="Published"></Result>
</template>
```

## #extra

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Result } from 'atelier-ui-vue/result';
</script>

<template>
  <Result title="Published">
    <template #extra><Button type="button">Details</Button></template>
  </Result>
</template>
```

## #title

```vue
<script setup lang="ts">
import { Result as AtResult } from 'atelier-ui-vue/result';
</script>

<template>
  <AtResult status="success" title="Saved" subTitle="The draft is ready.">
    <template #title><strong>Project settings</strong></template>
  </AtResult>
</template>
```

## #subTitle

```vue
<script setup lang="ts">
import { Result as AtResult } from 'atelier-ui-vue/result';
</script>

<template>
  <AtResult status="success" title="Saved" subTitle="The draft is ready.">
    <template #subTitle><strong>Your changes are ready.</strong></template>
  </AtResult>
</template>
```
