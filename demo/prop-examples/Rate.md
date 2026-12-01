# Rate

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Rate } from 'atelier-ui-vue/rate';
const value = ref(4);
</script>

<template>
  <Rate label="Rating" @change="value = $event" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { Rate } from 'atelier-ui-vue/rate';
</script>

<template>
  <Rate :defaultValue="4" label="Rating" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Rate } from 'atelier-ui-vue/rate';
const result = ref('');
</script>

<template>
  <Rate :defaultValue="3" label="Rating" @change="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onHoverChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Rate } from 'atelier-ui-vue/rate';
const result = ref('');
</script>

<template>
  <Rate :defaultValue="3" label="Rating" @hoverChange="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## count

```vue
<script setup lang="ts">
import { Rate } from 'atelier-ui-vue/rate';
</script>

<template>
  <Rate :defaultValue="3" label="Rating" :count="7" />
</template>
```

## allowHalf

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Rate } from 'atelier-ui-vue/rate';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">allowHalf</Checkbox>
  <Rate :defaultValue="2.5" label="Rating" :allowHalf="enabled" />
</template>
```

## allowClear

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Rate } from 'atelier-ui-vue/rate';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">allowClear</Checkbox>
  <Rate :defaultValue="3" label="Rating" :allowClear="enabled" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Rate } from 'atelier-ui-vue/rate';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <Rate :defaultValue="3" label="Rating" :disabled="enabled" />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Rate } from 'atelier-ui-vue/rate';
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
  <Rate :defaultValue="3" label="Rating" :size="choices[choice]" />
</template>
```

## character

```vue
<script setup lang="ts">
import { Rate } from 'atelier-ui-vue/rate';
</script>

<template>
  <Rate :defaultValue="3" label="Rating" character="♥" />
</template>
```

## tooltips

```vue
<script setup lang="ts">
import { Rate } from 'atelier-ui-vue/rate';
</script>

<template>
  <Rate :defaultValue="3" label="Rating" :tooltips="['1', '2', '3', '4', '5']" />
</template>
```

## label

```vue
<script setup lang="ts">
import { Rate } from 'atelier-ui-vue/rate';
</script>

<template>
  <Rate :defaultValue="3" label="Workspace" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Rate as AtRate } from 'atelier-ui-vue/rate';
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
  <AtRate :defaultValue="3" allowHalf @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## #character

```vue
<script setup lang="ts">
import { Rate as AtRate } from 'atelier-ui-vue/rate';
</script>

<template>
  <AtRate :defaultValue="3" allowHalf>
    <template #character="{ index }">
      <strong>{{ index + 1 }}</strong>
    </template>
  </AtRate>
</template>
```
