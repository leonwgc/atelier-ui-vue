# Listy

## items

```vue
<script setup lang="ts">
import { Listy } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Listy :items="projects.slice(0, 6)" :height="144">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Listy>
</template>
```

## #item

```vue
<script setup lang="ts">
import { Listy } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Listy :items="projects" :height="144">
    <template #item="{ item: project, index }">
      <strong>{{ index + 1 }}. {{ project.name }}</strong>
    </template>
  </Listy>
</template>
```

## itemKey

```vue
<script setup lang="ts">
import { Listy } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Listy :items="projects" :height="144" :itemKey="(project) => project.id">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Listy>
</template>
```

## height

```vue
<script setup lang="ts">
import { Listy } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Listy :items="projects" :height="96">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Listy>
</template>
```

## itemHeight

```vue
<script setup lang="ts">
import { Listy } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Listy :items="projects" :height="144" :itemHeight="52">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Listy>
</template>
```

## dynamicHeight

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Listy } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">dynamicHeight</Checkbox>
  <Listy :items="projects" :height="144" :dynamicHeight="enabled">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Listy>
</template>
```

## overscan

```vue
<script setup lang="ts">
import { Listy } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Listy :items="projects" :height="144" :overscan="6">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Listy>
</template>
```

## onEndReached

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Listy } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
const result = ref('');
</script>

<template>
  <Listy :items="projects" :height="144" @endReached="() => (result = 'onEndReached')">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Listy>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## endReachedThreshold

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Listy } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
const reached = ref(false);
</script>

<template>
  <Listy :items="projects" :height="144" @endReached="() => (reached = true)" :endReachedThreshold="64">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Listy>
  <output>{{ reached ? 'End' : '↓' }}</output>
</template>
```

## onVisibleRangeChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Listy } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
const result = ref('');
</script>

<template>
  <Listy
    :items="projects"
    :height="144"
    @visibleRangeChange="(value) => (result = JSON.stringify(value))"
  >
    <template #item="{ item: project }">{{ project.name }}</template>
  </Listy>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## emptyText

```vue
<script setup lang="ts">
import { Listy } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Listy :items="projects.slice(0, 0)" :height="144" emptyText="No projects">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Listy>
</template>
```

## footer

```vue
<script setup lang="ts">
import { Listy } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <Listy footer="End of projects" :items="projects" :height="144">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Listy>
</template>
```

## split

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Listy } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">split</Checkbox>
  <Listy :items="projects" :height="144" :split="enabled">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Listy>
</template>
```

## ref

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Listy, type ListyRef } from 'atelier-ui-vue/listy';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
const list = ref<ListyRef | null>(null);
</script>

<template>
  <Button type="button" @click="() => list?.scrollTo(20)">→</Button>
  <Listy :items="projects" :height="144" ref="list">
    <template #item="{ item: project }">{{ project.name }}</template>
  </Listy>
</template>
```

## #empty

```vue
<script setup lang="ts">
import { Listy as AtListy } from 'atelier-ui-vue/listy';
</script>

<template>
  <AtListy :height="96" :itemHeight="32" :items="[]">
    <template #item="{ item }">{{ item }}</template>
    <template #empty><strong>No projects</strong></template>
  </AtListy>
</template>
```

## #footer

```vue
<script setup lang="ts">
import { Listy as AtListy } from 'atelier-ui-vue/listy';
</script>

<template>
  <AtListy :items="['Canvas', 'Paper', 'Glass']" :height="96" :itemHeight="32">
    <template #item="{ item }">{{ item }}</template>
    <template #footer><strong>End of projects</strong></template>
  </AtListy>
</template>
```
