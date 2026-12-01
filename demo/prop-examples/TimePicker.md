# TimePicker

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { TimePicker } from 'atelier-ui-vue/time-picker';
const value = ref<string | null>('15:30:00');
</script>

<template>
  <TimePicker @change="value = $event" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="15:30:00" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { TimePicker } from 'atelier-ui-vue/time-picker';
const result = ref('');
</script>

<template>
  <TimePicker defaultValue="09:30:00" @change="(value) => (result = value ?? '')" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## format

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { TimePicker } from 'atelier-ui-vue/time-picker';
const choices = ['HH:mm:ss', 'HH:mm'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="format"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <TimePicker defaultValue="09:30:00" :format="choices[choice]" />
</template>
```

## hourStep

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="09:30:00" :hourStep="3" />
</template>
```

## minuteStep

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="09:30:00" :minuteStep="15" />
</template>
```

## secondStep

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="09:30:00" format="HH:mm:ss" :secondStep="15" />
</template>
```

## disabledHours

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="09:30:00" :disabledHours="() => [0, 1, 2, 3]" />
</template>
```

## disabledMinutes

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="09:30:00" :disabledMinutes="(hour) => (hour === 9 ? [15, 30] : [])" />
</template>
```

## disabledSeconds

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="09:30:00" format="HH:mm:ss" :disabledSeconds="() => [0, 15, 30]" />
</template>
```

## minTime

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="09:30:00" minTime="09:00:00" />
</template>
```

## maxTime

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="09:30:00" maxTime="17:30:00" />
</template>
```

## placeholder

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker placeholder="Aurora Studio" />
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { TimePicker } from 'atelier-ui-vue/time-picker';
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
  <TimePicker defaultValue="09:30:00" :size="choices[choice]" />
</template>
```

## status

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { TimePicker } from 'atelier-ui-vue/time-picker';
const choices = ['warning', 'error'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="status"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <TimePicker defaultValue="09:30:00" :status="choices[choice]" />
</template>
```

## label

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="09:30:00" label="Workspace" />
</template>
```

## hint

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="09:30:00" hint="Use a short name" />
</template>
```

## error

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="09:30:00" error="A project name is required" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { TimePicker } from 'atelier-ui-vue/time-picker';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <TimePicker defaultValue="09:30:00" :disabled="enabled" />
</template>
```

## allowClear

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { TimePicker } from 'atelier-ui-vue/time-picker';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">allowClear</Checkbox>
  <TimePicker defaultValue="15:30:00" :allowClear="enabled" />
</template>
```

## showNow

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { TimePicker } from 'atelier-ui-vue/time-picker';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showNow</Checkbox>
  <TimePicker defaultValue="09:30:00" :showNow="enabled" />
</template>
```

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { TimePicker } from 'atelier-ui-vue/time-picker';
const shown = ref(false);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Open / close</Button>
  <TimePicker defaultValue="09:30:00" @update:open="shown = $event" :open="shown" />
</template>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { TimePicker } from 'atelier-ui-vue/time-picker';
const result = ref('');
</script>

<template>
  <TimePicker defaultValue="09:30:00" @update:open="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { TimePicker } from 'atelier-ui-vue/time-picker';
const choices = [
  'top-start',
  'top',
  'bottom',
  'left',
  'right',
  'bottom-start',
  'bottom-end',
  'top-end',
  'right-start',
  'right-end',
  'left-start',
  'left-end',
] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="placement"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <TimePicker defaultValue="09:30:00" :placement="choices[choice]" />
</template>
```

## popupClassName

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="09:30:00" popupClassName="studio-popup" />
</template>

<style>
.studio-popup {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## popupStyle

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <TimePicker defaultValue="09:30:00" :popupStyle="{ border: '2px solid rebeccapurple' }" />
</template>
```

## needConfirm

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { TimePicker } from 'atelier-ui-vue/time-picker';
const value = ref<string | null>('09:30');
</script>

<template>
  <TimePicker needConfirm label="Meeting time" :modelValue="value" @change="value = $event" />
  <output aria-live="polite">{{ value }}</output>
</template>
```

## defaultOpen

```vue
<script setup lang="ts">
import { TimePicker as AtTimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <AtTimePicker defaultValue="09:30" label="Start" defaultOpen />
</template>
```

## id

```vue
<script setup lang="ts">
import { TimePicker as AtTimePicker } from 'atelier-ui-vue/time-picker';
</script>

<template>
  <label for="studio-field">Focus project field</label>
  <AtTimePicker defaultValue="09:30" label="Start" id="studio-field" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { TimePicker as AtTimePicker } from 'atelier-ui-vue/time-picker';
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
  <AtTimePicker defaultValue="09:30" label="Start" @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```
