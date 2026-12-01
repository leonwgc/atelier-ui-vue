# ColorPicker

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const value = ref('#27816a');
</script>

<template>
  <ColorPicker @change="value = $event" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { ColorPicker } from 'atelier-ui-vue/color-picker';
</script>

<template>
  <ColorPicker defaultValue="#27816a" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const result = ref('');
</script>

<template>
  <ColorPicker defaultValue="#685cf6" @change="(value) => (result = value ?? '')" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onChangeComplete

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const result = ref('');
</script>

<template>
  <ColorPicker defaultValue="#685cf6" @changeComplete="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## format

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const choices = ['rgb', 'hex', 'hsl'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="format"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <ColorPicker defaultValue="#685cf6" :format="choices[choice]" />
</template>
```

## showAlpha

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showAlpha</Checkbox>
  <ColorPicker defaultValue="#685cf6" :showAlpha="enabled" />
</template>
```

## showText

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showText</Checkbox>
  <ColorPicker defaultValue="#685cf6" :showText="enabled" />
</template>
```

## presets

```vue
<script setup lang="ts">
import { ColorPicker } from 'atelier-ui-vue/color-picker';
</script>

<template>
  <ColorPicker defaultValue="#685cf6" :presets="['#685cf6', '#27816a', '#bb6323']" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <ColorPicker defaultValue="#685cf6" :disabled="enabled" />
</template>
```

## allowClear

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">allowClear</Checkbox>
  <ColorPicker defaultValue="#27816a" :allowClear="enabled" />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { ColorPicker } from 'atelier-ui-vue/color-picker';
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
  <ColorPicker defaultValue="#685cf6" :size="choices[choice]" />
</template>
```

## status

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const choices = ['warning', 'error'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="status"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <ColorPicker defaultValue="#685cf6" :status="choices[choice]" />
</template>
```

## label

```vue
<script setup lang="ts">
import { ColorPicker } from 'atelier-ui-vue/color-picker';
</script>

<template>
  <ColorPicker defaultValue="#685cf6" label="Workspace" />
</template>
```

## hint

```vue
<script setup lang="ts">
import { ColorPicker } from 'atelier-ui-vue/color-picker';
</script>

<template>
  <ColorPicker defaultValue="#685cf6" hint="Use a short name" />
</template>
```

## error

```vue
<script setup lang="ts">
import { ColorPicker } from 'atelier-ui-vue/color-picker';
</script>

<template>
  <ColorPicker defaultValue="#685cf6" error="A project name is required" />
</template>
```

## placeholder

```vue
<script setup lang="ts">
import { ColorPicker } from 'atelier-ui-vue/color-picker';
</script>

<template>
  <ColorPicker defaultValue="" placeholder="Aurora Studio" />
</template>
```

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const shown = ref(false);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Open / close</Button>
  <ColorPicker defaultValue="#685cf6" @update:open="shown = $event" :open="shown" />
</template>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const result = ref('');
</script>

<template>
  <ColorPicker defaultValue="#685cf6" @update:open="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const choices = [
  'top-start',
  'top',
  'bottom',
  'left',
  'right',
  'bottom-start',
  'bottom-end',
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
  <ColorPicker defaultValue="#685cf6" :placement="choices[choice]" />
</template>
```

## popupClassName

```vue
<script setup lang="ts">
import { ColorPicker } from 'atelier-ui-vue/color-picker';
</script>

<template>
  <ColorPicker defaultValue="#685cf6" popupClassName="studio-popup" />
</template>

<style>
.studio-popup {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## popupStyle

```vue
<script setup lang="ts">
import { ColorPicker } from 'atelier-ui-vue/color-picker';
</script>

<template>
  <ColorPicker defaultValue="#685cf6" :popupStyle="{ border: '2px solid rebeccapurple' }" />
</template>
```

## defaultOpen

```vue
<script setup lang="ts">
import { ColorPicker as AtColorPicker } from 'atelier-ui-vue/color-picker';
</script>

<template>
  <AtColorPicker defaultValue="#685cf6" showText defaultOpen />
</template>
```

## id

```vue
<script setup lang="ts">
import { ColorPicker as AtColorPicker } from 'atelier-ui-vue/color-picker';
</script>

<template>
  <label for="studio-field">Focus project field</label>
  <AtColorPicker defaultValue="#685cf6" showText id="studio-field" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { ColorPicker as AtColorPicker } from 'atelier-ui-vue/color-picker';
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
  <AtColorPicker defaultValue="#685cf6" showText @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```
