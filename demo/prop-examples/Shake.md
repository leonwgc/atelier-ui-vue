# Shake

## #default

```vue
<script setup lang="ts">
import { Shake } from 'atelier-ui-vue/shake';
</script>

<template>
  <Shake><strong>Aurora Studio</strong></Shake>
</template>
```

## active

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Shake } from 'atelier-ui-vue/shake';
const playing = ref(false);
</script>

<template>
  <Button type="button" @click="() => (playing = !playing)">Play / stop</Button>
  <Shake :active="playing">Aurora Studio</Shake>
</template>
```

## duration

```vue
<script setup lang="ts">
import { Shake } from 'atelier-ui-vue/shake';
</script>

<template>
  <Shake :duration="900">Aurora Studio</Shake>
</template>
```
