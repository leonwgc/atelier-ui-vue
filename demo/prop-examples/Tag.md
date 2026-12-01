# Tag

## variant

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Tag } from 'atelier-ui-vue/tag';
const choices = ['success', 'primary', 'danger', 'warning', 'neutral'] as const;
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
  <Tag :variant="choices[choice]">Aurora Studio</Tag>
</template>
```

## closable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Tag } from 'atelier-ui-vue/tag';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">closable</Checkbox>
  <Tag :closable="enabled">Aurora Studio</Tag>
</template>
```

## onClose

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tag } from 'atelier-ui-vue/tag';
const result = ref('');
</script>

<template>
  <Tag closable @close="() => (result = 'onClose')">Aurora Studio</Tag>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Tag } from 'atelier-ui-vue/tag';
</script>

<template>
  <Tag><strong>Review</strong></Tag>
</template>
```
