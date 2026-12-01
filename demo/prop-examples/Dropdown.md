# Dropdown

## items

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
</script>

<template>
  <Dropdown :items="[...items, { key: 'closed', label: 'Archive', disabled: true }]">
    <Button type="button">Studio</Button>
  </Dropdown>
</template>
```

## onSelect

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
const result = ref('');
</script>

<template>
  <Dropdown :items="items" @select="(key) => (result = key)">
    <Button type="button">Studio</Button>
  </Dropdown>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## showArrow

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showArrow</Checkbox>
  <Dropdown :items="items" :showArrow="enabled"><Button type="button">Studio</Button></Dropdown>
</template>
```

## matchTriggerWidth

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">matchTriggerWidth</Checkbox>
  <Dropdown :items="items" :matchTriggerWidth="enabled"><Button type="button">Studio</Button></Dropdown>
</template>
```

## menuClassName

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
</script>

<template>
  <Dropdown :items="items" menuClassName="studio-popup"><Button type="button">Studio</Button></Dropdown>
</template>

<style>
.studio-popup {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## #default

```vue
<script setup lang="ts">
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
</script>

<template>
  <Dropdown :items="items"><strong>Aurora Studio</strong></Dropdown>
</template>
```

## class

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
</script>

<template>
  <Dropdown :items="items" class="studio-accent"><Button type="button">Studio</Button></Dropdown>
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
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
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
  <Dropdown :items="items" :trigger="choices[choice]"><Button type="button">Studio</Button></Dropdown>
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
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
  <Dropdown :items="items" :placement="choices[choice]"><Button type="button">Studio</Button></Dropdown>
</template>
```

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
const shown = ref(false);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Open / close</Button>
  <Dropdown :items="items" @update:open="shown = $event" :open="shown">
    <Button type="button">Studio</Button>
  </Dropdown>
</template>
```

## defaultOpen

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">defaultOpen</Checkbox>
  <Dropdown :items="items" :key="Number(enabled)" :defaultOpen="enabled"><Button type="button">Studio</Button></Dropdown>
</template>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
const result = ref('');
</script>

<template>
  <Dropdown :items="items" @update:open="(value) => (result = JSON.stringify(value))">
    <Button type="button">Studio</Button>
  </Dropdown>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## mouseEnterDelay

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
</script>

<template>
  <Dropdown :items="items" trigger="hover" :mouseEnterDelay="650">
    <Button type="button">Studio</Button>
  </Dropdown>
</template>
```

## mouseLeaveDelay

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
</script>

<template>
  <Dropdown :items="items" trigger="hover" :mouseLeaveDelay="900">
    <Button type="button">Studio</Button>
  </Dropdown>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <Dropdown :items="items" :disabled="enabled"><Button type="button">Studio</Button></Dropdown>
</template>
```

## overlayClassName

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
</script>

<template>
  <Dropdown :items="items" overlayClassName="studio-popup">
    <Button type="button">Studio</Button>
  </Dropdown>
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
import { Dropdown } from 'atelier-ui-vue/dropdown';
const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];
</script>

<template>
  <Dropdown :items="items" :overlayStyle="{ border: '2px solid rebeccapurple' }">
    <Button type="button">Studio</Button>
  </Dropdown>
</template>
```

## #item

```vue
<script setup lang="ts">
import { Button as AtButton } from 'atelier-ui-vue/button';
import { Dropdown as AtDropdown } from 'atelier-ui-vue/dropdown';
</script>

<template>
  <AtDropdown
    :items="[
      { key: 'draft', label: 'Draft' },
      { key: 'review', label: 'Review' },
    ]"
    showArrow
  >
    <template #default><AtButton>Actions</AtButton></template>
    <template #item="{ item }">
      <strong>{{ item.label }} →</strong>
    </template>
  </AtDropdown>
</template>
```
