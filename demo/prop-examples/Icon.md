# Icon

## name

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Icon } from 'atelier-ui-vue/icon';
const choices = [
  'check',
  'search',
  'plus',
  'close',
  'arrow-right',
  'info',
  'more',
  'edit',
  'copy',
  'trash',
  'home',
  'folder',
  'users',
  'settings',
  'chat',
  'help',
] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="name"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Icon :name="choices[choice]" />
</template>
```

## size

```vue
<script setup lang="ts">
import { Icon } from 'atelier-ui-vue/icon';
</script>

<template>
  <Icon name="search" :size="32" />
</template>
```

## title

```vue
<script setup lang="ts">
import { Icon } from 'atelier-ui-vue/icon';
</script>

<template>
  <Icon name="search" title="Project settings" />
</template>
```

## class

```vue
<script setup lang="ts">
import { Icon } from 'atelier-ui-vue/icon';
</script>

<template>
  <Icon name="search" class="studio-accent" />
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## #default

```vue
<script setup lang="ts">
import { Icon } from 'atelier-ui-vue/icon';
</script>

<template>
  <Icon title="Activity" :size="28"><path d="M2 12h5l3-8 4 16 3-8h5" /></Icon>
</template>
```
