# InputOTP

## length

```vue
<script setup lang="ts">
import { InputOTP } from 'atelier-ui-vue/input-otp';
</script>

<template>
  <InputOTP ariaLabel="PIN" :length="4" />
</template>
```

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { InputOTP } from 'atelier-ui-vue/input-otp';
const value = ref('24');
</script>

<template>
  <InputOTP ariaLabel="PIN" @change="value = $event" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { InputOTP } from 'atelier-ui-vue/input-otp';
</script>

<template>
  <InputOTP ariaLabel="PIN" defaultValue="24" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { InputOTP } from 'atelier-ui-vue/input-otp';
const result = ref('');
</script>

<template>
  <InputOTP ariaLabel="PIN" @change="(value) => (result = value ?? '')" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onComplete

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { InputOTP } from 'atelier-ui-vue/input-otp';
const result = ref('');
</script>

<template>
  <InputOTP ariaLabel="PIN" :length="3" @complete="(value) => (result = value ?? '')" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { InputOTP } from 'atelier-ui-vue/input-otp';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <InputOTP ariaLabel="PIN" :disabled="enabled" />
</template>
```

## autoFocus

```vue
<script setup lang="ts">
import { InputOTP } from 'atelier-ui-vue/input-otp';
</script>

<template>
  <InputOTP ariaLabel="PIN" autoFocus />
</template>
```

## ariaLabel

```vue
<script setup lang="ts">
import { InputOTP } from 'atelier-ui-vue/input-otp';
</script>

<template>
  <InputOTP ariaLabel="Workspace verification code" />
</template>
```

## class

```vue
<script setup lang="ts">
import { InputOTP } from 'atelier-ui-vue/input-otp';
</script>

<template>
  <InputOTP ariaLabel="PIN" class="studio-accent" />
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { InputOTP as AtInputOTP } from 'atelier-ui-vue/input-otp';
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
  <AtInputOTP :length="4" defaultValue="12" @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```
