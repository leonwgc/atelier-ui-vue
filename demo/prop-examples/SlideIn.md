# SlideIn

## #default

```vue
<script setup lang="ts">
import { SlideIn } from 'atelier-ui-vue/slide-in';
</script>

<template>
  <SlideIn><strong>Aurora Studio</strong></SlideIn>
</template>
```

## direction

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { SlideIn } from 'atelier-ui-vue/slide-in';
const choices = ['right', 'left', 'up', 'down'] as const;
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
  <SlideIn :direction="choices[choice]">Aurora Studio</SlideIn>
</template>
```

## distance

```vue
<script setup lang="ts">
import { SlideIn } from 'atelier-ui-vue/slide-in';
</script>

<template>
  <SlideIn :distance="60">Aurora Studio</SlideIn>
</template>
```

## delay

```vue
<script setup lang="ts">
import { SlideIn } from 'atelier-ui-vue/slide-in';
</script>

<template>
  <SlideIn :delay="700">Aurora Studio</SlideIn>
</template>
```

## duration

```vue
<script setup lang="ts">
import { SlideIn } from 'atelier-ui-vue/slide-in';
</script>

<template>
  <SlideIn :duration="900">Aurora Studio</SlideIn>
</template>
```
