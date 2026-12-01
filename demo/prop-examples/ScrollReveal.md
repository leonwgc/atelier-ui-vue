# ScrollReveal

## #default

```vue
<script setup lang="ts">
import { ScrollReveal } from 'atelier-ui-vue/scroll-reveal';
</script>

<template>
  <div :style="{ height: 140, overflowY: 'auto' }">
    <div :style="{ height: 160 }">↓</div>
    <ScrollReveal><strong>Aurora Studio</strong></ScrollReveal>
    <div :style="{ height: 160 }" />
  </div>
</template>
```

## direction

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { ScrollReveal } from 'atelier-ui-vue/scroll-reveal';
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
  <div :style="{ height: 140, overflowY: 'auto' }">
    <div :style="{ height: 160 }">↓</div>
    <ScrollReveal :direction="choices[choice]">Aurora Studio</ScrollReveal>
    <div :style="{ height: 160 }" />
  </div>
</template>
```

## distance

```vue
<script setup lang="ts">
import { ScrollReveal } from 'atelier-ui-vue/scroll-reveal';
</script>

<template>
  <div :style="{ height: 140, overflowY: 'auto' }">
    <div :style="{ height: 160 }">↓</div>
    <ScrollReveal :distance="60">Aurora Studio</ScrollReveal>
    <div :style="{ height: 160 }" />
  </div>
</template>
```

## delay

```vue
<script setup lang="ts">
import { ScrollReveal } from 'atelier-ui-vue/scroll-reveal';
</script>

<template>
  <div :style="{ height: 140, overflowY: 'auto' }">
    <div :style="{ height: 160 }">↓</div>
    <ScrollReveal :delay="700">Aurora Studio</ScrollReveal>
    <div :style="{ height: 160 }" />
  </div>
</template>
```

## duration

```vue
<script setup lang="ts">
import { ScrollReveal } from 'atelier-ui-vue/scroll-reveal';
</script>

<template>
  <div :style="{ height: 140, overflowY: 'auto' }">
    <div :style="{ height: 160 }">↓</div>
    <ScrollReveal :duration="900">Aurora Studio</ScrollReveal>
    <div :style="{ height: 160 }" />
  </div>
</template>
```

## threshold

```vue
<script setup lang="ts">
import { ScrollReveal } from 'atelier-ui-vue/scroll-reveal';
</script>

<template>
  <div :style="{ height: 140, overflowY: 'auto' }">
    <div :style="{ height: 160 }">↓</div>
    <ScrollReveal :threshold="0.8">Aurora Studio</ScrollReveal>
    <div :style="{ height: 160 }" />
  </div>
</template>
```

## rootMargin

```vue
<script setup lang="ts">
import { ScrollReveal } from 'atelier-ui-vue/scroll-reveal';
</script>

<template>
  <div :style="{ height: 140, overflowY: 'auto' }">
    <div :style="{ height: 160 }">↓</div>
    <ScrollReveal rootMargin="-30px">Aurora Studio</ScrollReveal>
    <div :style="{ height: 160 }" />
  </div>
</template>
```

## once

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { ScrollReveal } from 'atelier-ui-vue/scroll-reveal';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">once</Checkbox>
  <div :style="{ height: 140, overflowY: 'auto' }">
    <div :style="{ height: 160 }">↓</div>
    <ScrollReveal :once="enabled">Aurora Studio</ScrollReveal>
    <div :style="{ height: 160 }" />
  </div>
</template>
```
