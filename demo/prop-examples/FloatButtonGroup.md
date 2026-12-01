# FloatButtonGroup

## shape

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { FloatButtonGroup, FloatButton } from 'atelier-ui-vue/float-button';
const choices = ['square', 'circle'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="shape"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <FloatButtonGroup inline trigger="click" :shape="choices[choice]">
    <FloatButton icon="+" tooltip="Add" />
  </FloatButtonGroup>
</template>
```

## type

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { FloatButtonGroup, FloatButton } from 'atelier-ui-vue/float-button';
const choices = ['primary', 'default'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="type"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <FloatButtonGroup inline trigger="click" :type="choices[choice]">
    <FloatButton icon="+" tooltip="Add" />
  </FloatButtonGroup>
</template>
```

## trigger

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { FloatButtonGroup, FloatButton } from 'atelier-ui-vue/float-button';
const choices = ['hover', 'click'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="trigger"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <FloatButtonGroup inline :trigger="choices[choice]">
    <FloatButton icon="+" tooltip="Add" />
  </FloatButtonGroup>
</template>
```

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { FloatButtonGroup, FloatButton } from 'atelier-ui-vue/float-button';
const shown = ref(false);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Open / close</Button>
  <FloatButtonGroup inline trigger="click" @update:open="shown = $event" :open="shown">
    <FloatButton icon="+" tooltip="Add" />
  </FloatButtonGroup>
</template>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { FloatButtonGroup, FloatButton } from 'atelier-ui-vue/float-button';
const result = ref('');
</script>

<template>
  <FloatButtonGroup inline trigger="click" @update:open="(value) => (result = JSON.stringify(value))">
    <FloatButton icon="+" tooltip="Add" />
  </FloatButtonGroup>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## icon

```vue
<script setup lang="ts">
import { FloatButtonGroup, FloatButton } from 'atelier-ui-vue/float-button';
</script>

<template>
  <FloatButtonGroup inline trigger="click" icon="✦">
    <FloatButton icon="+" tooltip="Add" />
  </FloatButtonGroup>
</template>
```

## closeIcon

```vue
<script setup lang="ts">
import { FloatButtonGroup, FloatButton } from 'atelier-ui-vue/float-button';
</script>

<template>
  <FloatButtonGroup inline trigger="click" closeIcon="×">
    <FloatButton icon="+" tooltip="Add" />
  </FloatButtonGroup>
</template>
```

## description

```vue
<script setup lang="ts">
import { FloatButtonGroup, FloatButton } from 'atelier-ui-vue/float-button';
</script>

<template>
  <FloatButtonGroup inline trigger="click" description="Aurora Studio">
    <FloatButton icon="+" tooltip="Add" />
  </FloatButtonGroup>
</template>
```

## tooltip

```vue
<script setup lang="ts">
import { FloatButtonGroup, FloatButton } from 'atelier-ui-vue/float-button';
</script>

<template>
  <FloatButtonGroup inline trigger="click" tooltip="Studio settings">
    <FloatButton icon="+" tooltip="Add" />
  </FloatButtonGroup>
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { FloatButtonGroup, FloatButton } from 'atelier-ui-vue/float-button';
const choices = ['right', 'top', 'bottom', 'left'] as const;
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
  <FloatButtonGroup inline trigger="click" :placement="choices[choice]">
    <FloatButton icon="+" tooltip="Add" />
  </FloatButtonGroup>
</template>
```

## inline

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { FloatButtonGroup, FloatButton } from 'atelier-ui-vue/float-button';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">inline</Checkbox>
  <FloatButtonGroup :inline="enabled" trigger="click">
    <FloatButton icon="+" tooltip="Add" />
  </FloatButtonGroup>
</template>
```

## #default

```vue
<script setup lang="ts">
import { FloatButtonGroup } from 'atelier-ui-vue/float-button';
</script>

<template>
  <FloatButtonGroup inline trigger="click"><strong>Aurora Studio</strong></FloatButtonGroup>
</template>
```

## #icon

```vue
<script setup lang="ts">
import { FloatButton as AtFloatButton } from 'atelier-ui-vue/float-button';
import { FloatButtonGroup as AtFloatButtonGroup } from 'atelier-ui-vue/float-button';
</script>

<template>
  <AtFloatButtonGroup inline>
    <template #default>
      <AtFloatButton description="Edit" />
      <AtFloatButton description="Save" />
    </template>
    <template #icon><strong>✦</strong></template>
  </AtFloatButtonGroup>
</template>
```

## #closeIcon

```vue
<script setup lang="ts">
import { FloatButton as AtFloatButton } from 'atelier-ui-vue/float-button';
import { FloatButtonGroup as AtFloatButtonGroup } from 'atelier-ui-vue/float-button';
</script>

<template>
  <AtFloatButtonGroup inline>
    <template #default>
      <AtFloatButton description="Edit" />
      <AtFloatButton description="Save" />
    </template>
    <template #closeIcon><strong>×</strong></template>
  </AtFloatButtonGroup>
</template>
```

## #description

```vue
<script setup lang="ts">
import { FloatButton as AtFloatButton } from 'atelier-ui-vue/float-button';
import { FloatButtonGroup as AtFloatButtonGroup } from 'atelier-ui-vue/float-button';
</script>

<template>
  <AtFloatButtonGroup inline>
    <template #default>
      <AtFloatButton description="Edit" />
      <AtFloatButton description="Save" />
    </template>
    <template #description><strong>Notes and drawings</strong></template>
  </AtFloatButtonGroup>
</template>
```
