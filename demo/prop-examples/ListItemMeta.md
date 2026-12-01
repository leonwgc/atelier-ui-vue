# ListItemMeta

## title

```vue
<script setup lang="ts">
import { ListItemMeta } from 'atelier-ui-vue/list';
</script>

<template>
  <ListItemMeta title="Project settings" />
</template>
```

## description

```vue
<script setup lang="ts">
import { ListItemMeta } from 'atelier-ui-vue/list';
</script>

<template>
  <ListItemMeta title="Aurora" description="Aurora Studio" />
</template>
```

## #avatar

```vue
<script setup lang="ts">
import { ListItemMeta } from 'atelier-ui-vue/list';
</script>

<template>
  <ListItemMeta title="Aurora">
    <template #avatar><span>LC</span></template>
  </ListItemMeta>
</template>
```

## avatar

```vue
<script setup lang="ts">
import { ListItemMeta } from 'atelier-ui-vue/list';
</script>

<template>
  <ListItemMeta avatar="LC" title="Luna Chen" description="Studio owner" />
</template>
```

## #title

```vue
<script setup lang="ts">
import { ListItemMeta } from 'atelier-ui-vue/list';
</script>

<template>
  <ListItemMeta description="Studio owner">
    <template #title><strong>Luna Chen</strong></template>
  </ListItemMeta>
</template>
```

## #description

```vue
<script setup lang="ts">
import { ListItemMeta } from 'atelier-ui-vue/list';
</script>

<template>
  <ListItemMeta title="Luna Chen">
    <template #description><small>Studio owner · Design</small></template>
  </ListItemMeta>
</template>
```
