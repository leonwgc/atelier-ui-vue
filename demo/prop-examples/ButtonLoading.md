# ButtonLoading

## variant

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Button } from 'atelier-ui-vue/button';
const choices = ['primary', 'secondary', 'tertiary', 'danger', 'ghost'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="variant"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Button loading :variant="choices[choice]">Aurora Studio</Button>
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Button } from 'atelier-ui-vue/button';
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
  <Button loading :size="choices[choice]">Aurora Studio</Button>
</template>
```

## loading

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Button } from 'atelier-ui-vue/button';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">loading</Checkbox>
  <Button :loading="enabled">Aurora Studio</Button>
</template>
```

## #icon

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
</script>

<template>
  <Button loading>
    <template #default>Aurora Studio</template>
    <template #icon><span aria-hidden="true">↗</span></template>
  </Button>
</template>
```

## fullWidth

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Button } from 'atelier-ui-vue/button';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">fullWidth</Checkbox>
  <Button loading :fullWidth="enabled">Aurora Studio</Button>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
</script>

<template>
  <Button loading><strong>Aurora Studio</strong></Button>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
</script>

<template>
  <Button loading disabled>Aurora Studio</Button>
</template>
```

## onClick

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
const result = ref('');
</script>

<template>
  <Button loading @click="() => (result = 'onClick')">Aurora Studio</Button>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## type

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
const saves = ref(0);
</script>

<template>
  <form @submit.prevent="saves++">
    <Button type="submit">Save draft</Button>
    <output>Saved {{ saves }} times</output>
  </form>
</template>
```
