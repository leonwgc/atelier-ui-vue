# Table

## columns

```vue
<script setup lang="ts">
import { Table } from 'atelier-ui-vue/table';
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
const rows = [
  { key: 'aurora', team: 'Design', project: 'Aurora' },
  { key: 'vega', team: 'Design', project: 'Vega' },
  { key: 'orion', team: 'Engineering', project: 'Orion' },
];
</script>

<template>
  <Table
    rowKey="key"
    :dataSource="rows"
    :columns="[
      {
        key: 'workspace',
        title: 'Workspace',
        children: [
          {
            key: 'team',
            title: 'Team',
            dataIndex: 'team',
            onCell: (_, i) => ({ rowSpan: [2, 0, 1][i] }),
          },
          { key: 'project', title: 'Project', dataIndex: 'project' },
        ],
      },
    ]"
  />
</template>
```

## dataSource

```vue
<script setup lang="ts">
import { Table } from 'atelier-ui-vue/table';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
</script>

<template>
  <Table :dataSource="projects.slice(0, 2)" :columns="columns" rowKey="key" :pageSize="2" />
</template>
```

## rowKey

```vue
<script setup lang="ts">
import { Table } from 'atelier-ui-vue/table';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
</script>

<template>
  <Table :dataSource="projects" :columns="columns" :rowKey="(project) => project.key" :pageSize="2" />
</template>
```

## loading

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Table } from 'atelier-ui-vue/table';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">loading</Checkbox>
  <Table :dataSource="projects" :columns="columns" rowKey="key" :pageSize="2" :loading="enabled" />
</template>
```

## emptyText

```vue
<script setup lang="ts">
import { Table } from 'atelier-ui-vue/table';
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
</script>

<template>
  <Table :dataSource="[]" :columns="columns" rowKey="key" :pageSize="2" emptyText="No projects" />
</template>
```

## mode

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Table } from 'atelier-ui-vue/table';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
const page = ref(1);
const choices = ['server', 'client'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="mode"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Table
    :dataSource="projects.slice(page - 1, page)"
    :columns="columns"
    rowKey="key"
    :pageSize="1"
    :mode="choices[choice]"
    :total="projects.length"
    :currentPage="page"
    @change="(change) => (page = change.page)"
  />
</template>
```

## pageSize

```vue
<script setup lang="ts">
import { Table } from 'atelier-ui-vue/table';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
</script>

<template>
  <Table :dataSource="projects" :columns="columns" rowKey="key" :pageSize="2" />
</template>
```

## currentPage

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Table } from 'atelier-ui-vue/table';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
const value = ref(2);
</script>

<template>
  <Table
    :dataSource="projects"
    :columns="columns"
    rowKey="key"
    :pageSize="2"
    @change="(change) => (value = change.page)"
    :currentPage="value"
  />
</template>
```

## total

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Table } from 'atelier-ui-vue/table';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
const page = ref(1);
</script>

<template>
  <Table
    :dataSource="projects.slice(page - 1, page)"
    :columns="columns"
    rowKey="key"
    :pageSize="1"
    mode="server"
    :total="projects.length"
    :currentPage="page"
    @change="(change) => (page = change.page)"
  />
</template>
```

## pageSizeOptions

```vue
<script setup lang="ts">
import { Table } from 'atelier-ui-vue/table';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
</script>

<template>
  <Table
    :dataSource="projects"
    :columns="columns"
    rowKey="key"
    :pageSize="2"
    :pageSizeOptions="[2, 5, 10]"
  />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Table } from 'atelier-ui-vue/table';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
const result = ref('');
</script>

<template>
  <Table
    :dataSource="projects"
    :columns="columns"
    rowKey="key"
    :pageSize="2"
    @change="(value) => (result = JSON.stringify(value))"
  />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## rowSelection

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Table } from 'atelier-ui-vue/table';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
const keys = ref<(string | number)[]>([]);
</script>

<template>
  <Table
    :dataSource="projects"
    :columns="columns"
    rowKey="key"
    :pageSize="2"
    :rowSelection="{ selectedRowKeys: keys, onChange: (value) => (keys = value) }"
  />
</template>
```

## class

```vue
<script setup lang="ts">
import { Table } from 'atelier-ui-vue/table';
const projects = [
  { key: 'aurora', title: 'Aurora' },
  { key: 'orion', title: 'Orion' },
  { key: 'vega', title: 'Vega' },
];
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
</script>

<template>
  <Table :dataSource="projects" :columns="columns" rowKey="key" :pageSize="2" class="studio-accent" />
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## scrollHeight

```vue
<script setup lang="ts">
import { Table } from 'atelier-ui-vue/table';
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
const rows = Array.from({ length: 20 }, (_, i) => ({ key: String(i), title: 'Project ' + (i + 1) }));
</script>

<template>
  <Table :columns="columns" :dataSource="rows" rowKey="key" :pageSize="20" :scrollHeight="160" />
</template>
```

## virtual

```vue
<script setup lang="ts">
import { Table } from 'atelier-ui-vue/table';
const columns = [{ key: 'title', title: 'Project', dataIndex: 'title', sorter: true }];
const rows = Array.from({ length: 2000 }, (_, index) => ({
  key: String(index),
  title: 'Project ' + (index + 1),
}));
</script>

<template>
  <Table
    :columns="columns"
    rowKey="key"
    :dataSource="rows"
    :virtual="{ rowHeight: 40 }"
    :scrollHeight="240"
    :pageSize="2000"
    :pageSizeOptions="[2000]"
  />
</template>
```

## onUpdate:pageSize

```vue
<script setup lang="ts">
import { Table as AtTable } from 'atelier-ui-vue/table';
import { ref } from 'vue';
const eventCount = ref(0);
const payload = ref('');
function record(...values: unknown[]) {
  eventCount.value++;
  payload.value = values
    .map((value) => (value instanceof Event ? value.type : JSON.stringify(value)))
    .join(' · ');
}
</script>

<template>
  <AtTable
    :columns="[
      { key: 'name', title: 'Material', dataIndex: 'name', sorter: true },
      { key: 'stock', title: 'Stock', dataIndex: 'stock' },
    ]"
    :dataSource="[
      { id: 'a', name: 'Canvas', stock: 18 },
      { id: 'b', name: 'Paper', stock: 24 },
    ]"
    rowKey="id"
    @update:pageSize="record"
  />
  <output aria-live="polite">update:pageSize × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:currentPage

```vue
<script setup lang="ts">
import { Table as AtTable } from 'atelier-ui-vue/table';
import { ref } from 'vue';
const eventCount = ref(0);
const payload = ref('');
function record(...values: unknown[]) {
  eventCount.value++;
  payload.value = values
    .map((value) => (value instanceof Event ? value.type : JSON.stringify(value)))
    .join(' · ');
}
</script>

<template>
  <AtTable
    :columns="[
      { key: 'name', title: 'Material', dataIndex: 'name', sorter: true },
      { key: 'stock', title: 'Stock', dataIndex: 'stock' },
    ]"
    :dataSource="[
      { id: 'a', name: 'Canvas', stock: 18 },
      { id: 'b', name: 'Paper', stock: 24 },
    ]"
    rowKey="id"
    @update:currentPage="record"
  />
  <output aria-live="polite">update:currentPage × {{ eventCount }} {{ payload }}</output>
</template>
```

## expandable

```vue
<script setup lang="ts">
import { Table as AtTable } from 'atelier-ui-vue/table';
</script>

<template>
  <AtTable
    :columns="[
      { key: 'name', title: 'Material', dataIndex: 'name', sorter: true },
      { key: 'stock', title: 'Stock', dataIndex: 'stock' },
    ]"
    :dataSource="[
      { id: 'a', name: 'Canvas', stock: 18 },
      { id: 'b', name: 'Paper', stock: 24 },
    ]"
    rowKey="id"
    :expandable="{}"
  >
    <template #expandedRow="{ record }">
      <strong>{{ record.name }} · Studio</strong>
    </template>
  </AtTable>
</template>
```

## #header

```vue
<script setup lang="ts">
import { Table as AtTable } from 'atelier-ui-vue/table';
</script>

<template>
  <AtTable
    :columns="[
      { key: 'name', title: 'Material', dataIndex: 'name', sorter: true },
      { key: 'stock', title: 'Stock', dataIndex: 'stock' },
    ]"
    :dataSource="[
      { id: 'a', name: 'Canvas', stock: 18 },
      { id: 'b', name: 'Paper', stock: 24 },
    ]"
    rowKey="id"
  >
    <template #header="{ column }">
      <strong>{{ column.title }} ↓</strong>
    </template>
  </AtTable>
</template>
```

## #cell

```vue
<script setup lang="ts">
import { Table as AtTable } from 'atelier-ui-vue/table';
</script>

<template>
  <AtTable
    :columns="[
      { key: 'name', title: 'Material', dataIndex: 'name', sorter: true },
      { key: 'stock', title: 'Stock', dataIndex: 'stock' },
    ]"
    :dataSource="[
      { id: 'a', name: 'Canvas', stock: 18 },
      { id: 'b', name: 'Paper', stock: 24 },
    ]"
    rowKey="id"
  >
    <template #cell="{ value }">
      <strong>{{ value }}</strong>
    </template>
  </AtTable>
</template>
```

## #expandedRow

```vue
<script setup lang="ts">
import { Table as AtTable } from 'atelier-ui-vue/table';
</script>

<template>
  <AtTable
    :columns="[
      { key: 'name', title: 'Material', dataIndex: 'name', sorter: true },
      { key: 'stock', title: 'Stock', dataIndex: 'stock' },
    ]"
    :dataSource="[
      { id: 'a', name: 'Canvas', stock: 18 },
      { id: 'b', name: 'Paper', stock: 24 },
    ]"
    rowKey="id"
    :expandable="{}"
  >
    <template #expandedRow="{ record }">
      <strong>{{ record.name }} · Studio</strong>
    </template>
  </AtTable>
</template>
```

## #empty

```vue
<script setup lang="ts">
import { Table as AtTable } from 'atelier-ui-vue/table';
</script>

<template>
  <AtTable
    :columns="[
      { key: 'name', title: 'Material', dataIndex: 'name', sorter: true },
      { key: 'stock', title: 'Stock', dataIndex: 'stock' },
    ]"
    rowKey="id"
    :dataSource="[]"
  >
    <template #empty><strong>No projects</strong></template>
  </AtTable>
</template>
```
