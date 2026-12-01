# Countdown

## value

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Countdown } from 'atelier-ui-vue/statistic';
const deadline = ref(Date.now() + 5000);
</script>

<template>
  <Countdown :value="deadline" />
</template>
```

## format

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Countdown } from 'atelier-ui-vue/statistic';
const deadline = ref(Date.now() + 5000);
</script>

<template>
  <Countdown :value="deadline" format="mm:ss.SSS" />
</template>
```

## onFinish

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Countdown } from 'atelier-ui-vue/statistic';
const deadline = ref(Date.now() + 5000);
const result = ref('');
</script>

<template>
  <Countdown :value="deadline" @finish="() => (result = 'onFinish')" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Countdown } from 'atelier-ui-vue/statistic';
const deadline = ref(Date.now() + 5000);
const result = ref('');
</script>

<template>
  <Countdown :value="deadline" @change="(remaining) => (result = String(Math.ceil(remaining / 1000)))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Countdown } from 'atelier-ui-vue/statistic';
const deadline = ref(Date.now() + 5000);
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
  <Countdown :value="deadline" :size="choices[choice]" />
</template>
```

## loading

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Countdown } from 'atelier-ui-vue/statistic';
const deadline = ref(Date.now() + 5000);
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">loading</Checkbox>
  <Countdown :value="deadline" :loading="enabled" />
</template>
```

## title

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Countdown } from 'atelier-ui-vue/statistic';
const deadline = ref(Date.now() + 5000);
</script>

<template>
  <Countdown :value="deadline" title="Project settings" />
</template>
```

## prefix

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Countdown } from 'atelier-ui-vue/statistic';
const deadline = ref(Date.now() + 5000);
</script>

<template>
  <Countdown :value="deadline" prefix="≈ " />
</template>
```

## suffix

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Countdown } from 'atelier-ui-vue/statistic';
const deadline = ref(Date.now() + 5000);
</script>

<template>
  <Countdown :value="deadline" suffix=" s" />
</template>
```

## valueStyle

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Countdown } from 'atelier-ui-vue/statistic';
const deadline = ref(Date.now() + 5000);
</script>

<template>
  <Countdown :value="deadline" :valueStyle="{ color: 'rebeccapurple', fontWeight: 700 }" />
</template>
```

## #prefix

```vue
<script setup lang="ts">
import { Countdown as AtCountdown } from 'atelier-ui-vue/statistic';
</script>

<template>
  <AtCountdown :value="0" title="Remaining">
    <template #prefix><strong>$</strong></template>
  </AtCountdown>
</template>
```

## #suffix

```vue
<script setup lang="ts">
import { Countdown as AtCountdown } from 'atelier-ui-vue/statistic';
</script>

<template>
  <AtCountdown :value="0" title="Remaining">
    <template #suffix><strong>USD</strong></template>
  </AtCountdown>
</template>
```

## #title

```vue
<script setup lang="ts">
import { Countdown as AtCountdown } from 'atelier-ui-vue/statistic';
</script>

<template>
  <AtCountdown :value="0" title="Remaining">
    <template #title><strong>Project settings</strong></template>
  </AtCountdown>
</template>
```
