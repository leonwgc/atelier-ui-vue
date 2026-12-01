# Stagger

## #default

```vue
<script setup lang="ts">
import { Stagger } from 'atelier-ui-vue/stagger';
</script>

<template>
  <Stagger>
    <strong>Aurora</strong>
    <span>Orion</span>
    <span>Vega</span>
  </Stagger>
</template>
```

## staggerDelay

```vue
<script setup lang="ts">
import { Stagger } from 'atelier-ui-vue/stagger';
</script>

<template>
  <Stagger :staggerDelay="250">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Stagger>
</template>
```

## duration

```vue
<script setup lang="ts">
import { Stagger } from 'atelier-ui-vue/stagger';
</script>

<template>
  <Stagger :duration="900">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Stagger>
</template>
```

## itemClassName

```vue
<script setup lang="ts">
import { Stagger } from 'atelier-ui-vue/stagger';
</script>

<template>
  <Stagger itemClassName="studio-accent">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Stagger>
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## items

```vue
<script setup lang="ts">
import { Stagger as AtStagger } from 'atelier-ui-vue/stagger';
</script>

<template>
  <AtStagger
    :items="[
      { id: 1, title: 'Aurora' },
      { id: 2, title: 'Orion' },
    ]"
  >
    <template #item="{ item }">
      <strong>{{ item.title }}</strong>
    </template>
  </AtStagger>
</template>
```

## getItemKey

```vue
<script setup lang="ts">
import { Stagger as AtStagger } from 'atelier-ui-vue/stagger';
</script>

<template>
  <AtStagger
    :items="[
      { id: 1, title: 'Aurora' },
      { id: 2, title: 'Orion' },
    ]"
    :getItemKey="(project) => project.id"
  >
    <template #item="{ item }">
      <strong>{{ item.title }}</strong>
    </template>
  </AtStagger>
</template>
```

## #item

```vue
<script setup lang="ts">
import { Stagger as AtStagger } from 'atelier-ui-vue/stagger';
</script>

<template>
  <AtStagger :items="['Canvas', 'Paper']">
    <template #default>
      <span>Canvas</span>
      <span>Paper</span>
    </template>
    <template #item="{ item }">
      <strong>{{ item }}</strong>
    </template>
  </AtStagger>
</template>
```
