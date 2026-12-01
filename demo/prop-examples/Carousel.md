# Carousel

## #default

```vue
<script setup lang="ts">
import { Carousel } from 'atelier-ui-vue/carousel';
</script>

<template>
  <Carousel>
    <span>Aurora</span>
    <span>Orion</span>
    <span>Vega</span>
  </Carousel>
</template>
```

## items

```vue
<script setup lang="ts">
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
</script>

<template>
  <Carousel :items="['Design', 'Review', 'Publish']" />
</template>
```

## autoplay

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">autoplay</Checkbox>
  <Carousel :items="items" :autoplay="enabled" />
</template>
```

## autoplaySpeed

```vue
<script setup lang="ts">
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
</script>

<template>
  <Carousel :items="items" autoplay :autoplaySpeed="1200" />
</template>
```

## pauseOnHover

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">pauseOnHover</Checkbox>
  <Carousel :items="items" autoplay :pauseOnHover="enabled" />
</template>
```

## effect

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const choices = ['fade', 'slide'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="effect"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Carousel :items="items" :effect="choices[choice]" />
</template>
```

## dots

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">dots</Checkbox>
  <Carousel :items="items" :dots="enabled" />
</template>
```

## dotPosition

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const choices = ['left', 'top', 'bottom', 'right'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="dotPosition"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Carousel :items="items" :dotPosition="choices[choice]" />
</template>
```

## arrows

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">arrows</Checkbox>
  <Carousel :items="items" :arrows="enabled" />
</template>
```

## infinite

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">infinite</Checkbox>
  <Carousel :items="items" :infinite="enabled" />
</template>
```

## draggable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">draggable</Checkbox>
  <Carousel :items="items" :draggable="enabled" />
</template>
```

## speed

```vue
<script setup lang="ts">
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
</script>

<template>
  <Carousel :items="items" :speed="900" />
</template>
```

## current

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const value = ref(1);
</script>

<template>
  <Carousel :items="items" @change="value = $event" :current="value" />
</template>
```

## defaultCurrent

```vue
<script setup lang="ts">
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
</script>

<template>
  <Carousel :items="items" :defaultCurrent="1" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const result = ref('');
</script>

<template>
  <Carousel :items="items" @change="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## aspectRatio

```vue
<script setup lang="ts">
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
</script>

<template>
  <Carousel :items="items" :aspectRatio="2.5" />
</template>
```

## label

```vue
<script setup lang="ts">
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
</script>

<template>
  <Carousel :items="items" label="Workspace" />
</template>
```

## ref

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Carousel, type CarouselRef } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const list = ref<CarouselRef | null>(null);
</script>

<template>
  <Button type="button" @click="() => list?.next()">→</Button>
  <Carousel :items="items" ref="list" />
</template>
```

## onAfterChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const result = ref('');
</script>

<template>
  <Carousel :items="items" @afterChange="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onBeforeChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const result = ref('');
</script>

<template>
  <Carousel :items="items" @beforeChange="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Carousel } from 'atelier-ui-vue/carousel';
const items = ['Aurora', 'Orion', 'Vega'];
const value = ref(1);
</script>

<template>
  <Carousel :items="items" @change="value = $event" :modelValue="value" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Carousel as AtCarousel } from 'atelier-ui-vue/carousel';
import { ref } from 'vue';
const eventCount = ref(0);
const payload = ref('');
function record(...values: unknown[]) {
  eventCount.value++;
  payload.value = values
    .map((value) => (value instanceof Event ? value.type : JSON.stringify(value)))
    .join(' · ');
}
</script>

<template>
  <AtCarousel :items="['Canvas', 'Paper']" arrows @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:current

```vue
<script setup lang="ts">
import { Carousel as AtCarousel } from 'atelier-ui-vue/carousel';
import { ref } from 'vue';
const eventCount = ref(0);
const payload = ref('');
function record(...values: unknown[]) {
  eventCount.value++;
  payload.value = values
    .map((value) => (value instanceof Event ? value.type : JSON.stringify(value)))
    .join(' · ');
}
</script>

<template>
  <AtCarousel :items="['Canvas', 'Paper']" arrows @update:current="record" />
  <output aria-live="polite">update:current × {{ eventCount }} {{ payload }}</output>
</template>
```

## #item

```vue
<script setup lang="ts">
import { Carousel as AtCarousel } from 'atelier-ui-vue/carousel';
</script>

<template>
  <AtCarousel :items="['Canvas', 'Paper']" arrows>
    <template #item="{ item, index }">
      <strong>{{ index + 1 }}. {{ item }}</strong>
    </template>
  </AtCarousel>
</template>
```
