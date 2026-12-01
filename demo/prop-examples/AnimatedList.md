# AnimatedList

## staggerDelay

```vue
<script setup lang="ts">
import { AnimatedList } from 'atelier-ui-vue/animated-list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <AnimatedList :items="projects.slice(0, 4)" :staggerDelay="250">
    <template #item="{ item: project }">{{ project.name }}</template>
  </AnimatedList>
</template>
```

## duration

```vue
<script setup lang="ts">
import { AnimatedList } from 'atelier-ui-vue/animated-list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <AnimatedList :items="projects.slice(0, 4)" :duration="900">
    <template #item="{ item: project }">{{ project.name }}</template>
  </AnimatedList>
</template>
```

## itemClassName

```vue
<script setup lang="ts">
import { AnimatedList } from 'atelier-ui-vue/animated-list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <AnimatedList :items="projects.slice(0, 4)" itemClassName="studio-accent">
    <template #item="{ item: project }">{{ project.name }}</template>
  </AnimatedList>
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
import { AnimatedList } from 'atelier-ui-vue/animated-list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <AnimatedList :items="projects.slice(0, 6)">
    <template #item="{ item: project }">{{ project.name }}</template>
  </AnimatedList>
</template>
```

## #item

```vue
<script setup lang="ts">
import { AnimatedList } from 'atelier-ui-vue/animated-list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <AnimatedList :items="projects.slice(0, 4)">
    <template #item="{ item: project, index }">
      <strong>{{ index + 1 }}. {{ project.name }}</strong>
    </template>
  </AnimatedList>
</template>
```

## getItemKey

```vue
<script setup lang="ts">
import { AnimatedList } from 'atelier-ui-vue/animated-list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <AnimatedList :items="projects.slice(0, 4)" :getItemKey="(project) => project.id">
    <template #item="{ item: project }">{{ project.name }}</template>
  </AnimatedList>
</template>
```
