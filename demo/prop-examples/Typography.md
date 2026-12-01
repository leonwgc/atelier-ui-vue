# Typography

## as

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Typography } from 'atelier-ui-vue/typography';
const choices = ['section', 'article', 'div'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="as"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Typography :as="choices[choice]">Aurora Studio</Typography>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
</script>

<template>
  <Typography><strong>Aurora Studio</strong></Typography>
</template>
```
