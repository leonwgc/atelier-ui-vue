# List

## dataSource

```vue
<script setup lang="ts">
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <List :dataSource="projects.slice(0, 6)" :height="160">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
</template>
```

## #item

```vue
<script setup lang="ts">
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <List :dataSource="projects" :height="160">
    <template #item="{ item: project, index }">
      <strong>{{ index + 1 }}. {{ project.name }}</strong>
    </template>
  </List>
</template>
```

## rowKey

```vue
<script setup lang="ts">
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <List :dataSource="projects" :height="160" :rowKey="(project) => project.id">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
</template>
```

## header

```vue
<script setup lang="ts">
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <List header="Studio projects" :dataSource="projects" :height="160">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
</template>
```

## footer

```vue
<script setup lang="ts">
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <List footer="End of projects" :dataSource="projects" :height="160">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
</template>
```

## bordered

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">bordered</Checkbox>
  <List :dataSource="projects" :height="160" :bordered="enabled">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
</template>
```

## split

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">split</Checkbox>
  <List :dataSource="projects" :height="160" :split="enabled">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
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
  <List :dataSource="projects" :height="160" :size="choices[choice]">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
</template>
```

## loading

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">loading</Checkbox>
  <List :dataSource="projects" :height="160" :loading="enabled">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
</template>
```

## loadingRows

```vue
<script setup lang="ts">
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <List :dataSource="projects" :height="160" loading :loadingRows="4">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
</template>
```

## emptyText

```vue
<script setup lang="ts">
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <List :dataSource="projects.slice(0, 0)" :height="160" emptyText="No projects">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
</template>
```

## grid

```vue
<script setup lang="ts">
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <List :dataSource="projects" :height="160" :grid="{ column: 3, gutter: 12 }">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
</template>
```

## pagination

```vue
<script setup lang="ts">
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <List :dataSource="projects" :height="160" :pagination="{ pageSize: 3 }">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
</template>
```

## onEndReached

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
const result = ref('');
</script>

<template>
  <List :dataSource="projects" :height="160" @endReached="() => (result = 'onEndReached')">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## height

```vue
<script setup lang="ts">
import { List } from 'atelier-ui-vue/list';
const projects = Array.from({ length: 32 }, (_, index) => ({
  id: index + 1,
  name: `Studio ${index + 1}`,
}));
</script>

<template>
  <List :dataSource="projects" :height="96">
    <template #item="{ item: project }">{{ project.name }}</template>
  </List>
</template>
```

## #header

```vue
<script setup lang="ts">
import { List as AtList } from 'atelier-ui-vue/list';
</script>

<template>
  <AtList :dataSource="['Canvas', 'Paper']" bordered>
    <template #item="{ item }">{{ item }}</template>
    <template #header><strong>Project directory</strong></template>
  </AtList>
</template>
```

## #footer

```vue
<script setup lang="ts">
import { List as AtList } from 'atelier-ui-vue/list';
</script>

<template>
  <AtList :dataSource="['Canvas', 'Paper']" bordered>
    <template #item="{ item }">{{ item }}</template>
    <template #footer><strong>End of projects</strong></template>
  </AtList>
</template>
```

## #empty

```vue
<script setup lang="ts">
import { List as AtList } from 'atelier-ui-vue/list';
</script>

<template>
  <AtList bordered :dataSource="[]">
    <template #item="{ item }">{{ item }}</template>
    <template #empty><strong>No projects</strong></template>
  </AtList>
</template>
```
