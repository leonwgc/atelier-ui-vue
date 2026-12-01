# Skeleton

## active

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Skeleton } from 'atelier-ui-vue/skeleton';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">active</Checkbox>
  <Skeleton :active="enabled" />
</template>
```

## avatar

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Skeleton } from 'atelier-ui-vue/skeleton';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">avatar</Checkbox>
  <Skeleton :avatar="enabled" />
</template>
```

## title

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Skeleton } from 'atelier-ui-vue/skeleton';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">title</Checkbox>
  <Skeleton :title="enabled" />
</template>
```

## paragraph

```vue
<script setup lang="ts">
import { Skeleton } from 'atelier-ui-vue/skeleton';
</script>

<template>
  <Skeleton :paragraph="{ rows: 4 }" />
</template>
```

## loading

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Skeleton } from 'atelier-ui-vue/skeleton';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">Loading activity</Checkbox>
  <Skeleton :loading="enabled" active>Project activity is up to date.</Skeleton>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Skeleton as AtSkeleton } from 'atelier-ui-vue/skeleton';
</script>

<template>
  <AtSkeleton active avatar :paragraph="{ rows: 2 }" :loading="false">
    <template #default><strong>Aurora Studio</strong></template>
  </AtSkeleton>
</template>
```
