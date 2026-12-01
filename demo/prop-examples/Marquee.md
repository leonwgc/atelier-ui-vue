# Marquee

## #default

```vue
<script setup lang="ts">
import { Marquee } from 'atelier-ui-vue/marquee';
</script>

<template>
  <Marquee><strong>Aurora Studio</strong></Marquee>
</template>
```

## duration

```vue
<script setup lang="ts">
import { Marquee } from 'atelier-ui-vue/marquee';
</script>

<template>
  <Marquee :duration="6">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Marquee>
</template>
```

## direction

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Marquee } from 'atelier-ui-vue/marquee';
const choices = ['right', 'left'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="direction"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Marquee :direction="choices[choice]">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Marquee>
</template>
```

## pauseOnHover

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Marquee } from 'atelier-ui-vue/marquee';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">pauseOnHover</Checkbox>
  <Marquee :pauseOnHover="enabled">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Marquee>
</template>
```

## gradient

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Marquee } from 'atelier-ui-vue/marquee';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">gradient</Checkbox>
  <Marquee :gradient="enabled">
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Marquee>
</template>
```
