# ListItem

## extra

```vue
<script setup lang="ts">
import { ListItem } from 'atelier-ui-vue/list';
</script>

<template>
  <ListItem extra="Owner · Luna">
    <template #default>Aurora Studio</template>
  </ListItem>
</template>
```

## #default

```vue
<script setup lang="ts">
import { ListItem } from 'atelier-ui-vue/list';
</script>

<template>
  <ListItem><strong>Aurora Studio</strong></ListItem>
</template>
```

## #extra

```vue
<script setup lang="ts">
import { ListItem } from 'atelier-ui-vue/list';
</script>

<template>
  <ListItem>
    <template #default>Aurora Studio</template>
    <template #extra><small>Owner</small></template>
  </ListItem>
</template>
```

## actions

```vue
<script setup lang="ts">
import { ListItemMeta as AtListItemMeta } from 'atelier-ui-vue/list';
import { ListItem as AtListItem } from 'atelier-ui-vue/list';
</script>

<template>
  <AtListItem :actions="['Edit', 'Archive']">
    <AtListItemMeta title="Sketchbook" description="Notes and drawings" />
  </AtListItem>
</template>
```

## #actions

```vue
<script setup lang="ts">
import { ListItemMeta as AtListItemMeta } from 'atelier-ui-vue/list';
import { ListItem as AtListItem } from 'atelier-ui-vue/list';
</script>

<template>
  <AtListItem>
    <template #default><AtListItemMeta title="Sketchbook" description="Notes and drawings" /></template>
    <template #actions><strong>Review draft</strong></template>
  </AtListItem>
</template>
```

## #action

```vue
<script setup lang="ts">
import { ListItemMeta as AtListItemMeta } from 'atelier-ui-vue/list';
import { ListItem as AtListItem } from 'atelier-ui-vue/list';
</script>

<template>
  <AtListItem :actions="['Edit', 'Archive']">
    <template #default><AtListItemMeta title="Sketchbook" description="Notes and drawings" /></template>
    <template #action="{ action }">
      <strong>{{ action }} →</strong>
    </template>
  </AtListItem>
</template>
```
