# Card

## title

```vue
<script setup lang="ts">
import { Card } from 'atelier-ui-vue/card';
</script>

<template>
  <Card title="Project settings">Aurora Studio</Card>
</template>
```

## extra

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Card } from 'atelier-ui-vue/card';
</script>

<template>
  <Card extra="Owner · Luna">
    <template #default>Aurora Studio</template>
  </Card>
</template>
```

## hoverable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Card } from 'atelier-ui-vue/card';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">hoverable</Checkbox>
  <Card :hoverable="enabled">Aurora Studio</Card>
</template>
```

## bordered

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Card } from 'atelier-ui-vue/card';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">bordered</Checkbox>
  <Card :bordered="enabled">Aurora Studio</Card>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Card } from 'atelier-ui-vue/card';
</script>

<template>
  <Card><strong>Aurora Studio</strong></Card>
</template>
```

## loading

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Card } from 'atelier-ui-vue/card';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">Loading project</Checkbox>
  <Card title="Project" :loading="enabled">Aurora Studio</Card>
</template>
```

## #extra

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Card } from 'atelier-ui-vue/card';
</script>

<template>
  <Card>
    <template #default>Aurora Studio</template>
    <template #extra><Button type="button">Details</Button></template>
  </Card>
</template>
```

## #cover

```vue
<script setup lang="ts">
import { Icon } from 'atelier-ui-vue/icon';
import { Card } from 'atelier-ui-vue/card';
</script>

<template>
  <Card>
    <template #default>Aurora Studio</template>
    <template #cover>
      <div :style="{ background: 'var(--at-color-primary-soft)', padding: 24 }">
        <Icon name="folder" :size="32" />
      </div>
    </template>
  </Card>
</template>
```

## #actions

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Card } from 'atelier-ui-vue/card';
const saved = ref(false);
</script>

<template>
  <Card title="Aurora Studio">
    <template #default>{{ saved ? 'Saved projects' : 'Recent projects' }}</template>
    <template #actions>
      <Button size="sm" @click="() => (saved = !saved)">{{ saved ? 'Unsave' : 'Save' }}</Button>
    </template>
  </Card>
</template>
```

## #title

```vue
<script setup lang="ts">
import { Card as AtCard } from 'atelier-ui-vue/card';
</script>

<template>
  <AtCard title="Sketchbook" extra="01" hoverable>
    <template #default>Notes and drawings</template>
    <template #title><strong>Project settings</strong></template>
  </AtCard>
</template>
```
