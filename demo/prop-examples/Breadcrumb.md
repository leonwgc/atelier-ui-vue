# Breadcrumb

## items

```vue
<script setup lang="ts">
import { Breadcrumb } from 'atelier-ui-vue/breadcrumb';
const items = [{ title: 'Studio' }, { title: 'Projects' }, { title: 'Aurora' }];
</script>

<template>
  <Breadcrumb :items="items.slice(0, 2).reverse()" />
</template>
```

## separator

```vue
<script setup lang="ts">
import { Breadcrumb } from 'atelier-ui-vue/breadcrumb';
const items = [{ title: 'Studio' }, { title: 'Projects' }, { title: 'Aurora' }];
</script>

<template>
  <Breadcrumb :items="items" separator="→" />
</template>
```

## #title

```vue
<script setup lang="ts">
import { Breadcrumb as AtBreadcrumb } from 'atelier-ui-vue/breadcrumb';
</script>

<template>
  <AtBreadcrumb :items="[{ title: 'Library', href: '#library' }, { title: 'Sketchbook' }]">
    <template #title="{ item }">
      <strong>{{ item.title }}</strong>
    </template>
  </AtBreadcrumb>
</template>
```

## #separator

```vue
<script setup lang="ts">
import { Breadcrumb as AtBreadcrumb } from 'atelier-ui-vue/breadcrumb';
</script>

<template>
  <AtBreadcrumb :items="[{ title: 'Library', href: '#library' }, { title: 'Sketchbook' }]">
    <template #separator><strong>→</strong></template>
  </AtBreadcrumb>
</template>
```
