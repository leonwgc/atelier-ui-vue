# Switch

## checkedChildren

```vue
<script setup lang="ts">
import { Switch } from 'atelier-ui-vue/switch';
</script>

<template>
  <Switch aria-label="Studio" defaultChecked checkedChildren="ON" />
</template>
```

## unCheckedChildren

```vue
<script setup lang="ts">
import { Switch } from 'atelier-ui-vue/switch';
</script>

<template>
  <Switch aria-label="Studio" unCheckedChildren="OFF" />
</template>
```

## checked

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Switch } from 'atelier-ui-vue/switch';
const value = ref(true);
</script>

<template>
  <Switch aria-label="Studio" @change="(event) => (value = event)" :checked="value" />
</template>
```

## defaultChecked

```vue
<script setup lang="ts">
import { Switch } from 'atelier-ui-vue/switch';
</script>

<template>
  <Switch aria-label="Studio" defaultChecked />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { Switch } from 'atelier-ui-vue/switch';
</script>

<template>
  <Switch aria-label="Studio" disabled />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Switch } from 'atelier-ui-vue/switch';
const result = ref('');
</script>

<template>
  <Switch aria-label="Studio" @change="(event) => (result = String(event))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## loading

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Switch } from 'atelier-ui-vue/switch';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">Saving preferences</Checkbox>
  <Switch aria-label="Product updates" defaultChecked :loading="enabled" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Switch } from 'atelier-ui-vue/switch';
const value = ref(true);
</script>

<template>
  <Switch aria-label="Studio" @change="(event) => (value = event)" :modelValue="value" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Switch as AtSwitch } from 'atelier-ui-vue/switch';
import { ref } from 'vue';
const eventCount = ref(0);
const payload = ref('');
function record(...values: unknown[]) {
  eventCount.value++;
  payload.value = values
    .map((value) => (value instanceof Event ? value.type : JSON.stringify(value)))
    .join(' · ');
}
</script>

<template>
  <AtSwitch defaultChecked checkedChildren="ON" unCheckedChildren="OFF" @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:checked

```vue
<script setup lang="ts">
import { Switch as AtSwitch } from 'atelier-ui-vue/switch';
import { ref } from 'vue';
const eventCount = ref(0);
const payload = ref('');
function record(...values: unknown[]) {
  eventCount.value++;
  payload.value = values
    .map((value) => (value instanceof Event ? value.type : JSON.stringify(value)))
    .join(' · ');
}
</script>

<template>
  <AtSwitch defaultChecked checkedChildren="ON" unCheckedChildren="OFF" @update:checked="record" />
  <output aria-live="polite">update:checked × {{ eventCount }} {{ payload }}</output>
</template>
```

## #checkedChildren

```vue
<script setup lang="ts">
import { Switch as AtSwitch } from 'atelier-ui-vue/switch';
</script>

<template>
  <AtSwitch defaultChecked checkedChildren="ON" unCheckedChildren="OFF">
    <template #checkedChildren><strong>Online</strong></template>
  </AtSwitch>
</template>
```

## #unCheckedChildren

```vue
<script setup lang="ts">
import { Switch as AtSwitch } from 'atelier-ui-vue/switch';
</script>

<template>
  <AtSwitch defaultChecked checkedChildren="ON" unCheckedChildren="OFF">
    <template #unCheckedChildren><strong>Offline</strong></template>
  </AtSwitch>
</template>
```
