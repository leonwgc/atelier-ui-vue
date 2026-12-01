# Expand

## #default

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Expand } from 'atelier-ui-vue/expand';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <Expand :open="shown"><strong>Aurora Studio</strong></Expand>
</template>
```

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Expand } from 'atelier-ui-vue/expand';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <Expand :open="shown">Aurora Studio</Expand>
</template>
```

## duration

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Expand } from 'atelier-ui-vue/expand';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <Expand :open="shown" :duration="900">Aurora Studio</Expand>
</template>
```
