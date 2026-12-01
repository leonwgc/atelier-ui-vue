# Slider

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Slider } from 'atelier-ui-vue/slider';
const value = ref(75);
</script>

<template>
  <Slider
    label="Volume"
    @change="value = Array.isArray($event) ? $event[0] : $event"
    :modelValue="value"
  />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { Slider } from 'atelier-ui-vue/slider';
</script>

<template>
  <Slider :defaultValue="75" label="Volume" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Slider } from 'atelier-ui-vue/slider';
const result = ref('');
</script>

<template>
  <Slider :defaultValue="35" label="Volume" @change="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onChangeComplete

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Slider } from 'atelier-ui-vue/slider';
const result = ref('');
</script>

<template>
  <Slider
    :defaultValue="35"
    label="Volume"
    @changeComplete="(value) => (result = JSON.stringify(value))"
  />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## min

```vue
<script setup lang="ts">
import { Slider } from 'atelier-ui-vue/slider';
</script>

<template>
  <Slider :defaultValue="35" label="Volume" :min="5" />
</template>
```

## max

```vue
<script setup lang="ts">
import { Slider } from 'atelier-ui-vue/slider';
</script>

<template>
  <Slider :defaultValue="35" label="Volume" :max="50" />
</template>
```

## step

```vue
<script setup lang="ts">
import { Slider } from 'atelier-ui-vue/slider';
</script>

<template>
  <Slider :defaultValue="35" label="Volume" :step="5" />
</template>
```

## range

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Slider } from 'atelier-ui-vue/slider';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">range</Checkbox>
  <Slider :defaultValue="[20, 65]" label="Volume" :range="enabled" />
</template>
```

## marks

```vue
<script setup lang="ts">
import { Slider } from 'atelier-ui-vue/slider';
</script>

<template>
  <Slider :defaultValue="35" label="Volume" :marks="{ 0: 'Min', 50: '50%', 100: 'Max' }" />
</template>
```

## tooltip

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Slider } from 'atelier-ui-vue/slider';
const choices = ['always', 'auto', 'none'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="tooltip"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Slider :defaultValue="35" label="Volume" :tooltip="choices[choice]" />
</template>
```

## tooltipFormatter

```vue
<script setup lang="ts">
import { Slider } from 'atelier-ui-vue/slider';
</script>

<template>
  <Slider :defaultValue="35" label="Volume" :tooltipFormatter="(value) => `${value}%`" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Slider } from 'atelier-ui-vue/slider';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <Slider :defaultValue="35" label="Volume" :disabled="enabled" />
</template>
```

## vertical

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Slider } from 'atelier-ui-vue/slider';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">vertical</Checkbox>
  <Slider :defaultValue="35" label="Volume" :vertical="enabled" />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Slider } from 'atelier-ui-vue/slider';
const choices = ['lg', 'sm', 'md'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="size"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Slider :defaultValue="35" label="Volume" :size="choices[choice]" />
</template>
```

## label

```vue
<script setup lang="ts">
import { Slider } from 'atelier-ui-vue/slider';
</script>

<template>
  <Slider :defaultValue="35" label="Workspace" />
</template>
```

## showValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Slider } from 'atelier-ui-vue/slider';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showValue</Checkbox>
  <Slider :defaultValue="35" label="Volume" :showValue="enabled" />
</template>
```

## included

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Slider } from 'atelier-ui-vue/slider';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">included</Checkbox>
  <Slider :defaultValue="35" label="Volume" :included="enabled" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Slider as AtSlider } from 'atelier-ui-vue/slider';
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
  <AtSlider
    :min="0"
    :max="100"
    :defaultValue="40"
    label="Opacity"
    showValue
    @update:modelValue="record"
  />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## #tooltip

```vue
<script setup lang="ts">
import { Slider as AtSlider } from 'atelier-ui-vue/slider';
</script>

<template>
  <AtSlider :min="0" :max="100" :defaultValue="40" label="Opacity" showValue tooltip="always">
    <template #tooltip="{ value }">
      <strong>{{ value }}%</strong>
    </template>
  </AtSlider>
</template>
```

## #mark

```vue
<script setup lang="ts">
import { Slider as AtSlider } from 'atelier-ui-vue/slider';
</script>

<template>
  <AtSlider
    :min="0"
    :max="100"
    :defaultValue="40"
    label="Opacity"
    showValue
    :marks="{ 0: '0%', 50: '50%', 100: '100%' }"
  >
    <template #mark="{ value }">
      <strong>{{ value }}%</strong>
    </template>
  </AtSlider>
</template>
```
