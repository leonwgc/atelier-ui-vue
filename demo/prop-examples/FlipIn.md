# FlipIn

## #default

```vue
<script setup lang="ts">
import { FlipIn } from 'atelier-ui-vue/flip-in';
</script>

<template>
  <FlipIn><strong>Aurora Studio</strong></FlipIn>
</template>
```

## direction

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { FlipIn } from 'atelier-ui-vue/flip-in';
const choices = ['x', 'y'] as const;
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
  <FlipIn :direction="choices[choice]">Aurora Studio</FlipIn>
</template>
```

## delay

```vue
<script setup lang="ts">
import { FlipIn } from 'atelier-ui-vue/flip-in';
</script>

<template>
  <FlipIn :delay="700">Aurora Studio</FlipIn>
</template>
```

## duration

```vue
<script setup lang="ts">
import { FlipIn } from 'atelier-ui-vue/flip-in';
</script>

<template>
  <FlipIn :duration="900">Aurora Studio</FlipIn>
</template>
```
