# InputPassword

## visible

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { InputPassword } from 'atelier-ui-vue/input-password';
const visible = ref(false);
</script>

<template>
  <InputPassword
    label="Password"
    defaultValue="example"
    :visible="visible"
    @visibleChange="visible = $event"
  />
</template>
```

## defaultVisible

```vue
<script setup lang="ts">
import { InputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <InputPassword label="Password" defaultValue="example" defaultVisible />
</template>
```

## onVisibleChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { InputPassword } from 'atelier-ui-vue/input-password';
const visible = ref(false);
</script>

<template>
  <InputPassword label="Password" @visibleChange="visible = $event" />
  <output aria-live="polite">{{ visible ? 'Visible' : 'Hidden' }}</output>
</template>
```

## variant

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { InputPassword } from 'atelier-ui-vue/input-password';
const choices = ['outlined', 'filled', 'borderless', 'underlined'] as const;
const index = ref(0);
</script>

<template>
  <Select
    label="variant"
    class="prop-demo__choice"
    size="sm"
    :options="choices.map((item, i) => ({ value: String(i), label: item }))"
    :modelValue="String(index)"
    @change="(value) => (index = Number(value))"
  />
  <InputPassword label="Access code" :variant="choices[index]" />
</template>
```

## showCount

```vue
<script setup lang="ts">
import { InputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <InputPassword label="Access code" showCount :maxLength="32" />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { InputPassword } from 'atelier-ui-vue/input-password';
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
  <InputPassword label="Project" :size="choices[choice]" />
</template>
```

## label

```vue
<script setup lang="ts">
import { InputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <InputPassword label="Workspace" />
</template>
```

## hint

```vue
<script setup lang="ts">
import { InputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <InputPassword label="Project" hint="Use a short name" />
</template>
```

## error

```vue
<script setup lang="ts">
import { InputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <InputPassword label="Project" error="A project name is required" />
</template>
```

## prefix

```vue
<script setup lang="ts">
import { InputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <InputPassword label="Project" prefix="@" />
</template>
```

## suffix

```vue
<script setup lang="ts">
import { InputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <InputPassword label="Project" suffix="USD" />
</template>
```

## clearable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { InputPassword } from 'atelier-ui-vue/input-password';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">clearable</Checkbox>
  <InputPassword label="Project" defaultValue="Aurora" :clearable="enabled" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { InputPassword } from 'atelier-ui-vue/input-password';
const value = ref('Aurora');
</script>

<template>
  <InputPassword label="Project" @change="(event) => (value = event)" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { InputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <InputPassword label="Project" defaultValue="Aurora" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { InputPassword } from 'atelier-ui-vue/input-password';
const result = ref('');
</script>

<template>
  <InputPassword label="Project" @change="(event) => (result = event)" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { InputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <InputPassword label="Project" disabled />
</template>
```

## maxLength

```vue
<script setup lang="ts">
import { InputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <InputPassword label="Project" :maxLength="8" />
</template>
```

## maxlength

```vue
<script setup lang="ts">
import { InputPassword as AtInputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <AtInputPassword defaultValue="pencil" label="Password" :maxlength="12" showCount />
</template>
```

## id

```vue
<script setup lang="ts">
import { InputPassword as AtInputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <label for="studio-field">Focus project field</label>
  <AtInputPassword defaultValue="pencil" label="Password" id="studio-field" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { InputPassword as AtInputPassword } from 'atelier-ui-vue/input-password';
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
  <AtInputPassword defaultValue="pencil" label="Password" @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:visible

```vue
<script setup lang="ts">
import { InputPassword as AtInputPassword } from 'atelier-ui-vue/input-password';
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
  <AtInputPassword defaultValue="pencil" label="Password" @update:visible="record" />
  <output aria-live="polite">update:visible × {{ eventCount }} {{ payload }}</output>
</template>
```

## #prefix

```vue
<script setup lang="ts">
import { InputPassword as AtInputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <AtInputPassword defaultValue="pencil" label="Password">
    <template #prefix><strong>$</strong></template>
  </AtInputPassword>
</template>
```

## #suffix

```vue
<script setup lang="ts">
import { InputPassword as AtInputPassword } from 'atelier-ui-vue/input-password';
</script>

<template>
  <AtInputPassword defaultValue="pencil" label="Password">
    <template #suffix><strong>USD</strong></template>
  </AtInputPassword>
</template>
```
