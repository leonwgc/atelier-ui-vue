# Badge

## count

```vue
<script setup lang="ts">
import { Badge } from 'atelier-ui-vue/badge';
</script>

<template>
  <Badge :count="7">Inbox</Badge>
</template>
```

## dot

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Badge } from 'atelier-ui-vue/badge';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">dot</Checkbox>
  <Badge :count="8" :dot="enabled">Inbox</Badge>
</template>
```

## overflowCount

```vue
<script setup lang="ts">
import { Badge } from 'atelier-ui-vue/badge';
</script>

<template>
  <Badge :count="18" :overflowCount="9">Inbox</Badge>
</template>
```

## showZero

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Badge } from 'atelier-ui-vue/badge';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showZero</Checkbox>
  <Badge :count="0" :showZero="enabled">Inbox</Badge>
</template>
```

## status

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Badge } from 'atelier-ui-vue/badge';
const choices = ['processing', 'error', 'warning', 'success', 'default'] as const;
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
  <Badge :count="8" :status="choices[choice]">Inbox</Badge>
</template>
```

## text

```vue
<script setup lang="ts">
import { Badge } from 'atelier-ui-vue/badge';
</script>

<template>
  <Badge :count="8" status="processing" text="In review">Inbox</Badge>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Badge } from 'atelier-ui-vue/badge';
</script>

<template>
  <Badge :count="8"><strong>Aurora Studio</strong></Badge>
</template>
```

## #text

```vue
<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Badge as AtBadge } from 'atelier-ui-vue/badge';
</script>

<template>
  <AtBadge :count="12">
    <template #default><AtButton>Inbox</AtButton></template>
    <template #text><strong>Online</strong></template>
  </AtBadge>
</template>
```

## #count

```vue
<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Badge as AtBadge } from 'atelier-ui-vue/badge';
</script>

<template>
  <AtBadge :count="12">
    <template #default><AtButton>Inbox</AtButton></template>
    <template #count><strong>12+</strong></template>
  </AtBadge>
</template>
```
