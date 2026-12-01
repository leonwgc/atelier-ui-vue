# Masonry

## items

```vue
<script setup lang="ts">
import { Masonry } from 'atelier-ui-vue/masonry';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Masonry :items="projects.slice(0, 6)" :columns="3">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Masonry>
</template>
```

## dataSource

```vue
<script setup lang="ts">
import { Masonry } from 'atelier-ui-vue/masonry';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Masonry :columns="3" :dataSource="projects.slice(0, 6)">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Masonry>
</template>
```

## #item

```vue
<script setup lang="ts">
import { Masonry } from 'atelier-ui-vue/masonry';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Masonry :items="projects" :columns="3">
    <template #item="{ item: project, index }">
      <strong>{{ index + 1 }}. {{ project.name }}</strong>
    </template>
  </Masonry>
</template>
```

## itemKey

```vue
<script setup lang="ts">
import { Masonry } from 'atelier-ui-vue/masonry';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Masonry :items="projects" :columns="3" :itemKey="(project) => project.id">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Masonry>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Masonry } from 'atelier-ui-vue/masonry';
</script>

<template>
  <Masonry :columns="3">
    <article>Aurora</article>
    <article>Orion</article>
    <article>Vega</article>
  </Masonry>
</template>
```

## columns

```vue
<script setup lang="ts">
import { Masonry } from 'atelier-ui-vue/masonry';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Masonry :items="projects" :columns="2">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Masonry>
</template>
```

## gap

```vue
<script setup lang="ts">
import { Masonry } from 'atelier-ui-vue/masonry';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Masonry :items="projects" :columns="3" :gap="24">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Masonry>
</template>
```

## sequential

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Masonry } from 'atelier-ui-vue/masonry';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">sequential</Checkbox>
  <Masonry :items="projects" :columns="3" :sequential="enabled">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Masonry>
</template>
```

## onLayout

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Masonry } from 'atelier-ui-vue/masonry';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
const result = ref('');
</script>

<template>
  <Masonry :items="projects" :columns="3" @layout="(value) => (result = JSON.stringify(value))">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Masonry>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```
