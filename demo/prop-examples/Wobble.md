# Wobble

## #default

```vue
<script setup lang="ts">
import { Wobble } from 'atelier-ui-vue/wobble';
</script>

<template>
  <Wobble><strong>Aurora Studio</strong></Wobble>
</template>
```

## active

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Wobble } from 'atelier-ui-vue/wobble';
const playing = ref(false);
</script>

<template>
  <Button type="button" @click="() => (playing = !playing)">Play / stop</Button>
  <Wobble :active="playing">Aurora Studio</Wobble>
</template>
```

## duration

```vue
<script setup lang="ts">
import { Wobble } from 'atelier-ui-vue/wobble';
</script>

<template>
  <Wobble :duration="900">Aurora Studio</Wobble>
</template>
```
