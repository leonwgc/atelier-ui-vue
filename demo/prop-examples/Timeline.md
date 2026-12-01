# Timeline

## items

```vue
<script setup lang="ts">
import { Timeline } from 'atelier-ui-vue/timeline';
const items = [
  { key: 'draft', content: 'Draft', label: '09:00' },
  { key: 'review', content: 'Review', label: '10:30' },
];
</script>

<template>
  <Timeline :items="items.slice(0, 2).reverse()" />
</template>
```

## pending

```vue
<script setup lang="ts">
import { Timeline } from 'atelier-ui-vue/timeline';
const items = [
  { key: 'draft', content: 'Draft', label: '09:00' },
  { key: 'review', content: 'Review', label: '10:30' },
];
</script>

<template>
  <Timeline :items="items" pending="Review" />
</template>
```

## #label

```vue
<script setup lang="ts">
import { Timeline as AtTimeline } from 'atelier-ui-vue/timeline';
</script>

<template>
  <AtTimeline
    :items="[
      { key: 'one', content: 'Draft saved', label: '09:30' },
      { key: 'two', content: 'Review', label: '11:30' },
    ]"
  >
    <template #label="{ item }">
      <strong>{{ item.label }} UTC</strong>
    </template>
  </AtTimeline>
</template>
```

## #item

```vue
<script setup lang="ts">
import { Timeline as AtTimeline } from 'atelier-ui-vue/timeline';
</script>

<template>
  <AtTimeline
    :items="[
      { key: 'one', content: 'Draft saved', label: '09:30' },
      { key: 'two', content: 'Review', label: '11:30' },
    ]"
  >
    <template #item="{ item }">
      <strong>{{ item.content }}</strong>
    </template>
  </AtTimeline>
</template>
```

## #pending

```vue
<script setup lang="ts">
import { Timeline as AtTimeline } from 'atelier-ui-vue/timeline';
</script>

<template>
  <AtTimeline
    :items="[
      { key: 'one', content: 'Draft saved', label: '09:30' },
      { key: 'two', content: 'Review', label: '11:30' },
    ]"
    pending="Waiting"
  >
    <template #pending><strong>Waiting for approval…</strong></template>
  </AtTimeline>
</template>
```
