# Alert

## variant

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Alert } from 'atelier-ui-vue/alert';
const choices = ['warning', 'error', 'info', 'success'] as const;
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
  <Alert :variant="choices[choice]">Aurora Studio</Alert>
</template>
```

## title

```vue
<script setup lang="ts">
import { Alert } from 'atelier-ui-vue/alert';
</script>

<template>
  <Alert title="Project settings">Aurora Studio</Alert>
</template>
```

## closable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Alert } from 'atelier-ui-vue/alert';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">closable</Checkbox>
  <Alert :closable="enabled">Aurora Studio</Alert>
</template>
```

## onClose

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Alert } from 'atelier-ui-vue/alert';
const result = ref('');
</script>

<template>
  <Alert closable @close="() => (result = 'onClose')">Aurora Studio</Alert>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Alert } from 'atelier-ui-vue/alert';
</script>

<template>
  <Alert><strong>Aurora Studio</strong></Alert>
</template>
```

## #action

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Alert } from 'atelier-ui-vue/alert';
const restored = ref(false);
</script>

<template>
  <Alert
    :variant="restored ? 'success' : 'warning'"
    :title="restored ? 'Project restored' : 'Project archived'"
  >
    <template #action>
      <template v-if="!restored">
        <Button size="sm" @click="() => (restored = true)">Undo</Button>
      </template>
    </template>
  </Alert>
</template>
```

## #title

```vue
<script setup lang="ts">
import { Alert as AtAlert } from 'atelier-ui-vue/alert';
</script>

<template>
  <AtAlert variant="success" title="Saved" closable>
    <template #default>Your changes are ready.</template>
    <template #title><strong>Project settings</strong></template>
  </AtAlert>
</template>
```
