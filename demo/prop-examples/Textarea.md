# Textarea

## label

```vue
<script setup lang="ts">
import { Textarea } from 'atelier-ui-vue/textarea';
</script>

<template>
  <Textarea label="Workspace" />
</template>
```

## hint

```vue
<script setup lang="ts">
import { Textarea } from 'atelier-ui-vue/textarea';
</script>

<template>
  <Textarea label="Project" hint="Use a short name" />
</template>
```

## error

```vue
<script setup lang="ts">
import { Textarea } from 'atelier-ui-vue/textarea';
</script>

<template>
  <Textarea label="Project" error="A project name is required" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Textarea } from 'atelier-ui-vue/textarea';
const value = ref('Aurora');
</script>

<template>
  <Textarea label="Project" @change="(event) => (value = event)" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { Textarea } from 'atelier-ui-vue/textarea';
</script>

<template>
  <Textarea label="Project" defaultValue="Aurora" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Textarea } from 'atelier-ui-vue/textarea';
const result = ref('');
</script>

<template>
  <Textarea label="Project" @change="(event) => (result = event)" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## placeholder

```vue
<script setup lang="ts">
import { Textarea } from 'atelier-ui-vue/textarea';
</script>

<template>
  <Textarea label="Project" placeholder="Aurora Studio" />
</template>
```

## rows

```vue
<script setup lang="ts">
import { Textarea } from 'atelier-ui-vue/textarea';
</script>

<template>
  <Textarea label="Project" :rows="4" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { Textarea } from 'atelier-ui-vue/textarea';
</script>

<template>
  <Textarea label="Project" disabled />
</template>
```

## maxLength

```vue
<script setup lang="ts">
import { Textarea } from 'atelier-ui-vue/textarea';
</script>

<template>
  <Textarea label="Project" :maxLength="8" />
</template>
```

## autoSize

```vue
<script setup lang="ts">
import { Textarea } from 'atelier-ui-vue/textarea';
</script>

<template>
  <Textarea
    label="Release notes"
    :autoSize="{ minRows: 2, maxRows: 5 }"
    placeholder="Add one change per line"
  />
</template>
```

## showCount

```vue
<script setup lang="ts">
import { Textarea } from 'atelier-ui-vue/textarea';
</script>

<template>
  <Textarea label="Project summary" showCount :maxLength="80" />
</template>
```

## id

```vue
<script setup lang="ts">
import { Textarea as AtTextarea } from 'atelier-ui-vue/textarea';
</script>

<template>
  <label for="studio-field">Focus project field</label>
  <AtTextarea label="Notes" defaultValue="Draft" showCount id="studio-field" />
</template>
```

## maxlength

```vue
<script setup lang="ts">
import { Textarea as AtTextarea } from 'atelier-ui-vue/textarea';
</script>

<template>
  <AtTextarea label="Notes" defaultValue="Draft" :maxlength="12" showCount />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Textarea as AtTextarea } from 'atelier-ui-vue/textarea';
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
  <AtTextarea label="Notes" defaultValue="Draft" showCount @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```
