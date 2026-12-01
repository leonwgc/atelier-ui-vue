# Empty

## description

```vue
<script setup lang="ts">
import { Empty } from 'atelier-ui-vue/empty';
</script>

<template>
  <Empty description="Aurora Studio" />
</template>
```

## #default

```vue
<script setup lang="ts">
import { Empty } from 'atelier-ui-vue/empty';
</script>

<template>
  <Empty description="No projects"><strong>Aurora Studio</strong></Empty>
</template>
```

## #image

```vue
<script setup lang="ts">
import { Empty } from 'atelier-ui-vue/empty';
</script>

<template>
  <Empty description="No projects">
    <template #image><span>◇</span></template>
  </Empty>
</template>
```

## #description

```vue
<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Empty as AtEmpty } from 'atelier-ui-vue/empty';
</script>

<template>
  <AtEmpty>
    <template #default><AtButton>Refresh</AtButton></template>
    <template #description><strong>Notes and drawings</strong></template>
  </AtEmpty>
</template>
```
