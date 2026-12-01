# Popconfirm

## title

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <Popconfirm title="Project settings"><Button type="button">Studio</Button></Popconfirm>
</template>
```

## description

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <Popconfirm title="Remove Aurora?" description="Aurora Studio">
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>
```

## icon

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <Popconfirm title="Remove Aurora?" icon="✦"><Button type="button">Studio</Button></Popconfirm>
</template>
```

## onConfirm

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
const result = ref('');
</script>

<template>
  <Popconfirm
    title="Remove Aurora?"
    @confirm="
      () => {
        result = 'onConfirm';
      }
    "
  >
    <Button type="button">Studio</Button>
  </Popconfirm>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onCancel

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
const result = ref('');
</script>

<template>
  <Popconfirm title="Remove Aurora?" @cancel="() => (result = 'onCancel')">
    <Button type="button">Studio</Button>
  </Popconfirm>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## okText

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <Popconfirm title="Remove Aurora?" okText="Publish"><Button type="button">Studio</Button></Popconfirm>
</template>
```

## cancelText

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <Popconfirm title="Remove Aurora?" cancelText="Keep draft">
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>
```

## okType

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
const choices = ['danger', 'primary'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="okType"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Popconfirm title="Remove Aurora?" :okType="choices[choice]">
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>
```

## showCancel

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showCancel</Checkbox>
  <Popconfirm title="Remove Aurora?" :showCancel="enabled">
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>
```

## errorText

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <Popconfirm
    title="Remove Aurora?"
    @confirm="
      async () => {
        throw new Error('Offline');
      }
    "
    errorText="Please retry"
  >
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <Popconfirm title="Remove Aurora?"><strong>Aurora Studio</strong></Popconfirm>
</template>
```

## class

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <Popconfirm title="Remove Aurora?" class="studio-accent">
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <Popconfirm title="Remove Aurora?" :disabled="enabled">
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>
```

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
const shown = ref(false);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Open / close</Button>
  <Popconfirm title="Remove Aurora?" @update:open="shown = $event" :open="shown">
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>
```

## defaultOpen

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">defaultOpen</Checkbox>
  <Popconfirm title="Remove Aurora?" :key="Number(enabled)" :defaultOpen="enabled">
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
const result = ref('');
</script>

<template>
  <Popconfirm title="Remove Aurora?" @update:open="(value) => (result = JSON.stringify(value))">
    <Button type="button">Studio</Button>
  </Popconfirm>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
const choices = [
  'top',
  'bottom',
  'left',
  'right',
  'bottom-start',
  'bottom-end',
  'top-start',
  'top-end',
  'right-start',
  'right-end',
  'left-start',
  'left-end',
] as const;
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
  <Popconfirm title="Remove Aurora?" :placement="choices[choice]">
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>
```

## mouseEnterDelay

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <Popconfirm title="Remove Aurora?" :mouseEnterDelay="650">
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>
```

## mouseLeaveDelay

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <Popconfirm title="Remove Aurora?" :mouseLeaveDelay="900">
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>
```

## overlayClassName

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <Popconfirm title="Remove Aurora?" overlayClassName="studio-popup">
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>

<style>
.studio-popup {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## overlayStyle

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <Popconfirm title="Remove Aurora?" :overlayStyle="{ border: '2px solid rebeccapurple' }">
    <Button type="button">Studio</Button>
  </Popconfirm>
</template>
```

## #icon

```vue
<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Popconfirm as AtPopconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <AtPopconfirm title="Remove draft?" description="This will remove the selected draft.">
    <template #default><AtButton>Remove</AtButton></template>
    <template #icon><strong>✦</strong></template>
  </AtPopconfirm>
</template>
```

## #title

```vue
<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Popconfirm as AtPopconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <AtPopconfirm title="Remove draft?" description="This will remove the selected draft.">
    <template #default><AtButton>Remove</AtButton></template>
    <template #title><strong>Project settings</strong></template>
  </AtPopconfirm>
</template>
```

## #description

```vue
<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Popconfirm as AtPopconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <AtPopconfirm title="Remove draft?" description="This will remove the selected draft.">
    <template #default><AtButton>Remove</AtButton></template>
    <template #description><strong>Notes and drawings</strong></template>
  </AtPopconfirm>
</template>
```

## #error

```vue
<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Popconfirm as AtPopconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <AtPopconfirm
    title="Remove draft?"
    description="This will remove the selected draft."
    :onConfirm="
      () => {
        throw new Error('Draft locked');
      }
    "
  >
    <template #default><AtButton>Remove</AtButton></template>
    <template #error><strong>The draft is locked. Try again.</strong></template>
  </AtPopconfirm>
</template>
```

## #cancelText

```vue
<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Popconfirm as AtPopconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <AtPopconfirm title="Remove draft?" description="This will remove the selected draft.">
    <template #default><AtButton>Remove</AtButton></template>
    <template #cancelText><strong>Keep draft</strong></template>
  </AtPopconfirm>
</template>
```

## #okText

```vue
<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Popconfirm as AtPopconfirm } from 'atelier-ui-vue/popconfirm';
</script>

<template>
  <AtPopconfirm title="Remove draft?" description="This will remove the selected draft.">
    <template #default><AtButton>Remove</AtButton></template>
    <template #okText><strong>Archive draft</strong></template>
  </AtPopconfirm>
</template>
```
