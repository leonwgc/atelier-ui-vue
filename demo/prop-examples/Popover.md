# Popover

## content

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popover } from 'atelier-ui-vue/popover';
</script>

<template>
  <Popover content="Project notes and drawings">
    <template #default><Button type="button">Studio</Button></template>
  </Popover>
</template>
```

## title

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popover } from 'atelier-ui-vue/popover';
</script>

<template>
  <Popover content="Aurora Studio" title="Project settings">
    <Button type="button">Studio</Button>
  </Popover>
</template>
```

## arrow

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Popover } from 'atelier-ui-vue/popover';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">arrow</Checkbox>
  <Popover content="Aurora Studio" :arrow="enabled"><Button type="button">Studio</Button></Popover>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Popover } from 'atelier-ui-vue/popover';
</script>

<template>
  <Popover content="Aurora Studio"><strong>Aurora Studio</strong></Popover>
</template>
```

## class

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popover } from 'atelier-ui-vue/popover';
</script>

<template>
  <Popover content="Aurora Studio" class="studio-accent"><Button type="button">Studio</Button></Popover>
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## trigger

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import { Popover } from 'atelier-ui-vue/popover';
const choices = ['hover', 'click', 'focus', 'contextMenu'] as const;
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
  <Popover content="Aurora Studio" :trigger="choices[choice]">
    <Button type="button">Studio</Button>
  </Popover>
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import { Popover } from 'atelier-ui-vue/popover';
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
  <Popover content="Aurora Studio" :placement="choices[choice]">
    <Button type="button">Studio</Button>
  </Popover>
</template>
```

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Popover } from 'atelier-ui-vue/popover';
const shown = ref(false);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Open / close</Button>
  <Popover content="Aurora Studio" @update:open="shown = $event" :open="shown">
    <Button type="button">Studio</Button>
  </Popover>
</template>
```

## defaultOpen

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Popover } from 'atelier-ui-vue/popover';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">defaultOpen</Checkbox>
  <Popover content="Aurora Studio" :key="Number(enabled)" :defaultOpen="enabled"><Button type="button">Studio</Button></Popover>
</template>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Popover } from 'atelier-ui-vue/popover';
const result = ref('');
</script>

<template>
  <Popover content="Aurora Studio" @update:open="(value) => (result = JSON.stringify(value))">
    <Button type="button">Studio</Button>
  </Popover>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## mouseEnterDelay

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popover } from 'atelier-ui-vue/popover';
</script>

<template>
  <Popover content="Aurora Studio" trigger="hover" :mouseEnterDelay="650">
    <Button type="button">Studio</Button>
  </Popover>
</template>
```

## mouseLeaveDelay

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popover } from 'atelier-ui-vue/popover';
</script>

<template>
  <Popover content="Aurora Studio" trigger="hover" :mouseLeaveDelay="900">
    <Button type="button">Studio</Button>
  </Popover>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Popover } from 'atelier-ui-vue/popover';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <Popover content="Aurora Studio" :disabled="enabled"><Button type="button">Studio</Button></Popover>
</template>
```

## overlayClassName

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popover } from 'atelier-ui-vue/popover';
</script>

<template>
  <Popover content="Aurora Studio" overlayClassName="studio-popup">
    <Button type="button">Studio</Button>
  </Popover>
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
import { Popover } from 'atelier-ui-vue/popover';
</script>

<template>
  <Popover content="Aurora Studio" :overlayStyle="{ border: '2px solid rebeccapurple' }">
    <Button type="button">Studio</Button>
  </Popover>
</template>
```

## #content

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Popover } from 'atelier-ui-vue/popover';
</script>

<template>
  <Popover>
    <template #default><Button type="button">Studio</Button></template>
    <template #content><strong>Aurora · Members</strong></template>
  </Popover>
</template>
```

## #title

```vue
<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Popover as AtPopover } from 'atelier-ui-vue/popover';
</script>

<template>
  <AtPopover title="Sketchbook" content="Notes and drawings" trigger="click">
    <template #default><AtButton>Details</AtButton></template>
    <template #title><strong>Project settings</strong></template>
  </AtPopover>
</template>
```
