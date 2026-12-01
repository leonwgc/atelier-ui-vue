# FlipCard

## front

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { FlipCard } from 'atelier-ui-vue/flip-card';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <FlipCard front="Aurora Studio" back="Orion" :flipped="shown"></FlipCard>
</template>
```

## back

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { FlipCard } from 'atelier-ui-vue/flip-card';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <FlipCard back="Review notes" front="Aurora" :flipped="shown"></FlipCard>
</template>
```

## flipped

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { FlipCard } from 'atelier-ui-vue/flip-card';
const shown = ref(false);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <FlipCard front="Aurora" back="Orion" :flipped="shown" />
</template>
```

## direction

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import { FlipCard } from 'atelier-ui-vue/flip-card';
const shown = ref(true);
const choices = ['vertical', 'horizontal'] as const;
const choice = ref(0);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <Select
    class="prop-demo__choice"
    label="direction"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <FlipCard front="Aurora" back="Orion" :flipped="shown" :direction="choices[choice]" />
</template>
```

## #front

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { FlipCard } from 'atelier-ui-vue/flip-card';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <FlipCard back="Orion" :flipped="shown">
    <template #front><strong>Aurora</strong></template>
  </FlipCard>
</template>
```

## #back

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { FlipCard } from 'atelier-ui-vue/flip-card';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <FlipCard front="Aurora" :flipped="shown">
    <template #back><strong>Orion</strong></template>
  </FlipCard>
</template>
```
