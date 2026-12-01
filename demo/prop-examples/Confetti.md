# Confetti

## #default

```vue
<script setup lang="ts">
import { Confetti } from 'atelier-ui-vue/confetti';
</script>

<template>
  <Confetti><strong>Aurora Studio</strong></Confetti>
</template>
```

## active

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Confetti } from 'atelier-ui-vue/confetti';
const playing = ref(false);
</script>

<template>
  <Button type="button" @click="() => (playing = !playing)">Play / stop</Button>
  <Confetti :active="playing">★</Confetti>
</template>
```

## count

```vue
<script setup lang="ts">
import { Confetti } from 'atelier-ui-vue/confetti';
</script>

<template>
  <Confetti :count="64">★</Confetti>
</template>
```

## duration

```vue
<script setup lang="ts">
import { Confetti } from 'atelier-ui-vue/confetti';
</script>

<template>
  <Confetti :duration="900">★</Confetti>
</template>
```

## colors

```vue
<script setup lang="ts">
import { Confetti } from 'atelier-ui-vue/confetti';
</script>

<template>
  <Confetti :colors="['#685cf6', '#27816a']">★</Confetti>
</template>
```
