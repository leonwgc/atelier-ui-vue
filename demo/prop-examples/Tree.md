# Tree

## treeData

```vue
<script setup lang="ts">
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
</script>

<template>
  <Tree :treeData="[...branches, { key: 'design', title: 'Design' }]" defaultExpandAll />
</template>
```

## checkable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">checkable</Checkbox>
  <Tree :treeData="branches" defaultExpandAll :checkable="enabled" />
</template>
```

## checkStrictly

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">checkStrictly</Checkbox>
  <Tree :treeData="branches" checkable defaultExpandAll :checkStrictly="enabled" />
</template>
```

## selectable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">selectable</Checkbox>
  <Tree :treeData="branches" defaultExpandAll :selectable="enabled" />
</template>
```

## multiple

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">multiple</Checkbox>
  <Tree :treeData="branches" defaultExpandAll :multiple="enabled" />
</template>
```

## expandedKeys

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const value = ref(['studio']);
</script>

<template>
  <Tree :treeData="branches" @expand="value = $event" :expandedKeys="value" />
</template>
```

## defaultExpandedKeys

```vue
<script setup lang="ts">
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
</script>

<template>
  <Tree :treeData="branches" :defaultExpandedKeys="['studio']" />
</template>
```

## defaultExpandAll

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">defaultExpandAll</Checkbox>
  <Tree :treeData="branches" :key="Number(enabled)" :defaultExpandAll="enabled" />
</template>
```

## onExpand

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const result = ref('');
</script>

<template>
  <Tree :treeData="branches" @expand="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## selectedKeys

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const value = ref(['orion']);
</script>

<template>
  <Tree :treeData="branches" @select="value = $event" defaultExpandAll :selectedKeys="value" />
</template>
```

## defaultSelectedKeys

```vue
<script setup lang="ts">
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
</script>

<template>
  <Tree :treeData="branches" defaultExpandAll :defaultSelectedKeys="['orion']" />
</template>
```

## onSelect

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const result = ref('');
</script>

<template>
  <Tree :treeData="branches" defaultExpandAll @select="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## checkedKeys

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const value = ref(['aurora']);
</script>

<template>
  <Tree :treeData="branches" @check="value = $event" checkable defaultExpandAll :checkedKeys="value" />
</template>
```

## defaultCheckedKeys

```vue
<script setup lang="ts">
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
</script>

<template>
  <Tree :treeData="branches" checkable defaultExpandAll :defaultCheckedKeys="['aurora']" />
</template>
```

## onCheck

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const result = ref('');
</script>

<template>
  <Tree
    :treeData="branches"
    checkable
    defaultExpandAll
    @check="(value) => (result = JSON.stringify(value))"
  />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## showLine

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showLine</Checkbox>
  <Tree :treeData="branches" defaultExpandAll :showLine="enabled" />
</template>
```

## showIcon

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showIcon</Checkbox>
  <Tree :treeData="branches" defaultExpandAll :showIcon="enabled" />
</template>
```

## icon

```vue
<script setup lang="ts">
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
</script>

<template>
  <Tree :treeData="branches" defaultExpandAll showIcon icon="✦" />
</template>
```

## switcherIcon

```vue
<script setup lang="ts">
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
</script>

<template>
  <Tree :treeData="branches" defaultExpandAll switcherIcon="▸" />
</template>
```

## #title

```vue
<script setup lang="ts">
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
</script>

<template>
  <Tree :treeData="branches" defaultExpandAll>
    <template #title="{ node }">
      <strong>{{ node.title }}</strong>
    </template>
  </Tree>
</template>
```

## filterValue

```vue
<script setup lang="ts">
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
</script>

<template>
  <Tree :treeData="branches" defaultExpandAll filterValue="Aurora" />
</template>
```

## loadData

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const loaded = ref(false);
</script>

<template>
  <Tree
    :treeData="[
      {
        key: 'studio',
        title: 'Studio',
        isLeaf: false,
        children: loaded ? branches[0].children : undefined,
      },
    ]"
    :loadData="
      async () => {
        loaded = true;
      }
    "
  />
</template>
```

## expandAction

```vue
<script setup lang="ts">
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
</script>

<template>
  <Tree :treeData="branches" defaultExpandAll expandAction="click" />
</template>
```

## blockNode

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">blockNode</Checkbox>
  <Tree :treeData="branches" defaultExpandAll :blockNode="enabled" />
</template>
```

## label

```vue
<script setup lang="ts">
import { Tree } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
</script>

<template>
  <Tree :treeData="branches" defaultExpandAll label="Workspace" />
</template>
```

## onReorder

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tree, type TreeNode } from 'atelier-ui-vue/tree';
const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];
const nodes = ref<TreeNode[]>(branches);
const moved = ref('');
</script>

<template>
  <Tree
    label="Reorder projects with drag or Alt + arrow keys"
    defaultExpandAll
    :treeData="nodes"
    @reorder="
      (next, move) => {
        nodes = next;
        moved = [move.key, move.position, move.target].join(' ');
      }
    "
  />
  <output aria-live="polite">{{ moved || '—' }}</output>
</template>
```

## virtual

```vue
<script setup lang="ts">
import { Tree } from 'atelier-ui-vue/tree';
const projects = Array.from({ length: 2000 }, (_, i) => ({
  key: String(i),
  title: 'Project ' + (i + 1),
}));
</script>

<template>
  <Tree :treeData="projects" :virtual="{ height: 224, itemHeight: 32 }" label="Project directory" />
</template>
```

## onUpdate:selectedKeys

```vue
<script setup lang="ts">
import { Tree as AtTree } from 'atelier-ui-vue/tree';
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
  <AtTree
    :treeData="[
      {
        key: 'materials',
        title: 'Materials',
        children: [
          { key: 'paper', title: 'Paper' },
          { key: 'canvas', title: 'Canvas' },
        ],
      },
    ]"
    :defaultExpandedKeys="['materials']"
    checkable
    @update:selectedKeys="record"
  />
  <output aria-live="polite">update:selectedKeys × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:expandedKeys

```vue
<script setup lang="ts">
import { Tree as AtTree } from 'atelier-ui-vue/tree';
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
  <AtTree
    :treeData="[
      {
        key: 'materials',
        title: 'Materials',
        children: [
          { key: 'paper', title: 'Paper' },
          { key: 'canvas', title: 'Canvas' },
        ],
      },
    ]"
    :defaultExpandedKeys="['materials']"
    checkable
    @update:expandedKeys="record"
  />
  <output aria-live="polite">update:expandedKeys × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:checkedKeys

```vue
<script setup lang="ts">
import { Tree as AtTree } from 'atelier-ui-vue/tree';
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
  <AtTree
    :treeData="[
      {
        key: 'materials',
        title: 'Materials',
        children: [
          { key: 'paper', title: 'Paper' },
          { key: 'canvas', title: 'Canvas' },
        ],
      },
    ]"
    :defaultExpandedKeys="['materials']"
    checkable
    @update:checkedKeys="record"
  />
  <output aria-live="polite">update:checkedKeys × {{ eventCount }} {{ payload }}</output>
</template>
```

## #icon

```vue
<script setup lang="ts">
import { Tree as AtTree } from 'atelier-ui-vue/tree';
</script>

<template>
  <AtTree
    :treeData="[
      {
        key: 'materials',
        title: 'Materials',
        children: [
          { key: 'paper', title: 'Paper' },
          { key: 'canvas', title: 'Canvas' },
        ],
      },
    ]"
    :defaultExpandedKeys="['materials']"
    checkable
    showIcon
  >
    <template #icon="{ leaf }">
      <strong>{{ leaf ? '◇' : '▣' }}</strong>
    </template>
  </AtTree>
</template>
```

## #switcherIcon

```vue
<script setup lang="ts">
import { Tree as AtTree } from 'atelier-ui-vue/tree';
</script>

<template>
  <AtTree
    :treeData="[
      {
        key: 'materials',
        title: 'Materials',
        children: [
          { key: 'paper', title: 'Paper' },
          { key: 'canvas', title: 'Canvas' },
        ],
      },
    ]"
    :defaultExpandedKeys="['materials']"
    checkable
  >
    <template #switcherIcon="{ expanded }">
      <strong>{{ expanded ? '−' : '+' }}</strong>
    </template>
  </AtTree>
</template>
```
