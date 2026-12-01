# Avatar

## src

```vue
<script setup lang="ts">
import { Avatar } from 'atelier-ui-vue/avatar';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <Avatar name="Luna Chen" :src="swatch" />
</template>
```

## alt

```vue
<script setup lang="ts">
import { Avatar } from 'atelier-ui-vue/avatar';
</script>

<template>
  <Avatar name="Luna Chen" alt="Luna Chen" />
</template>
```

## name

```vue
<script setup lang="ts">
import { Avatar } from 'atelier-ui-vue/avatar';
</script>

<template>
  <Avatar name="Alex Rivera" />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Avatar } from 'atelier-ui-vue/avatar';
const choices = ['lg', 'sm', 'md'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="size"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Avatar name="Luna Chen" :size="choices[choice]" />
</template>
```

## shape

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Avatar } from 'atelier-ui-vue/avatar';
const choices = ['square', 'circle'] as const;
const index = ref(0);
</script>

<template>
  <Select
    label="shape"
    class="prop-demo__choice"
    size="sm"
    :options="choices.map((item, i) => ({ value: String(i), label: item }))"
    :modelValue="String(index)"
    @change="(value) => (index = Number(value))"
  />
  <Avatar name="Aurora" size="lg" :shape="choices[index]" />
</template>
```
