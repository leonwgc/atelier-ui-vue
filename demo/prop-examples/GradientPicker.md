# GradientPicker

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ColorPicker, type GradientColor } from 'atelier-ui-vue/color-picker';
const { Gradient } = ColorPicker;
const sunset: GradientColor = {
  angle: 45,
  stops: [
    { color: '#e06948', percent: 0 },
    { color: '#7566cb', percent: 100 },
  ],
};
const gradient = ref(sunset);
</script>

<template>
  <Gradient :modelValue="gradient" @change="gradient = $event" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { ColorPicker, type GradientColor } from 'atelier-ui-vue/color-picker';
const { Gradient } = ColorPicker;
const sunset: GradientColor = {
  angle: 45,
  stops: [
    { color: '#e06948', percent: 0 },
    { color: '#7566cb', percent: 100 },
  ],
};
</script>

<template>
  <Gradient :defaultValue="sunset" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ColorPicker, type GradientColor } from 'atelier-ui-vue/color-picker';
const { Gradient } = ColorPicker;
const sunset: GradientColor = {
  angle: 45,
  stops: [
    { color: '#e06948', percent: 0 },
    { color: '#7566cb', percent: 100 },
  ],
};
const gradient = ref(sunset);
</script>

<template>
  <Gradient :defaultValue="sunset" @change="gradient = $event" />
  <output aria-live="polite">{{ gradient.angle }}° · {{ gradient.stops.length }}color stops</output>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const { Gradient } = ColorPicker;
</script>

<template>
  <Gradient disabled />
</template>
```

## label

```vue
<script setup lang="ts">
import { ColorPicker } from 'atelier-ui-vue/color-picker';
const { Gradient } = ColorPicker;
</script>

<template>
  <Gradient label="Banner gradient" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { ColorPicker as AtColorPicker } from 'atelier-ui-vue/color-picker';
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
  <AtColorPicker.Gradient @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```
