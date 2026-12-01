# Tooltip

## title

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Tooltip } from 'atelier-ui-vue/tooltip';
</script>

<template>
  <Tooltip title="Project settings"><Button type="button">Studio</Button></Tooltip>
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import { Tooltip } from 'atelier-ui-vue/tooltip';
const choices = ['top', 'bottom', 'left', 'right'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="placement"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Tooltip title="Aurora Studio" :placement="choices[choice]">
    <Button type="button">Studio</Button>
  </Tooltip>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Tooltip } from 'atelier-ui-vue/tooltip';
</script>

<template>
  <Tooltip title="Aurora Studio"><strong>Aurora Studio</strong></Tooltip>
</template>
```

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tooltip } from 'atelier-ui-vue/tooltip';
const open = ref(false);
</script>

<template>
  <Button @click="() => (open = !open)">Toggle hint</Button>
  <Tooltip :open="open" title="Visible on request"><span>Project name</span></Tooltip>
</template>
```

## defaultOpen

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Tooltip } from 'atelier-ui-vue/tooltip';
</script>

<template>
  <Tooltip defaultOpen title="Enter a unique name"><Button>Project name</Button></Tooltip>
</template>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tooltip } from 'atelier-ui-vue/tooltip';
const open = ref(false);
</script>

<template>
  <Tooltip @update:open="open = $event" title="Updated today"><Button>Activity</Button></Tooltip>
  <output aria-live="polite">{{ open ? 'Hint open' : 'Hint closed' }}</output>
</template>
```

## #title

```vue
<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Tooltip as AtTooltip } from 'atelier-ui-vue/tooltip';
</script>

<template>
  <AtTooltip title="Save draft">
    <template #default><AtButton>Save</AtButton></template>
    <template #title><strong>Project settings</strong></template>
  </AtTooltip>
</template>
```
