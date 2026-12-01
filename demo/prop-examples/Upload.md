# Upload

## accept

```vue
<script setup lang="ts">
import { Upload } from 'atelier-ui-vue/upload';
</script>

<template>
  <Upload accept=".png,.jpg" />
</template>
```

## multiple

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Upload } from 'atelier-ui-vue/upload';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">multiple</Checkbox>
  <Upload :multiple="enabled" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Upload } from 'atelier-ui-vue/upload';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <Upload :disabled="enabled" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Upload } from 'atelier-ui-vue/upload';
const result = ref('');
</script>

<template>
  <Upload @change="(files) => (result = files.map((file) => file.name).join(', '))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## maxCount

```vue
<script setup lang="ts">
import { Upload } from 'atelier-ui-vue/upload';
</script>

<template>
  <Upload multiple :maxCount="2" aria-label="Choose up to two attachments" />
</template>
```

## customRequest

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Upload } from 'atelier-ui-vue/upload';
const fail = ref(false);
import type { UploadRequest } from 'atelier-ui-vue/upload';
const upload = async ({ signal, onProgress }: UploadRequest) => {
  // Simulate the transport locally. A real adapter can pass the signal to fetch.
  for (const percent of [25, 50, 75, 100]) {
    await new Promise((resolve) => setTimeout(resolve, 180));
    signal.throwIfAborted();
    if (fail.value) throw new Error('Simulated upload failure');
    onProgress(percent);
  }
};
</script>

<template>
  <Checkbox :checked="fail" @change="(event) => (fail = event)">Simulate a failed upload</Checkbox>
  <Upload multiple :customRequest="upload" />
</template>
```

## directory

```vue
<script setup lang="ts">
import { Upload } from 'atelier-ui-vue/upload';
</script>

<template>
  <Upload directory aria-label="Select a project folder" />
</template>
```

## pastable

```vue
<script setup lang="ts">
import { Upload } from 'atelier-ui-vue/upload';
</script>

<template>
  <Upload multiple pastable aria-label="Focus the choose button, then paste files" />
</template>
```

## listType

```vue
<script setup lang="ts">
import { Upload } from 'atelier-ui-vue/upload';
</script>

<template>
  <Upload multiple listType="picture" accept="image/*" />
</template>
```
