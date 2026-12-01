# TimeRangePicker

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { TimePicker, type TimeRange } from 'atelier-ui-vue/time-picker';
const { RangePicker } = TimePicker;
const range = ref<TimeRange>(['09:00', '10:00']);
</script>

<template>
  <RangePicker :modelValue="range" @change="range = $event" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { TimePicker, type TimeRange } from 'atelier-ui-vue/time-picker';
const { RangePicker } = TimePicker;
const range = ref<TimeRange>([null, null]);
</script>

<template>
  <RangePicker @change="range = $event" />
  <output aria-live="polite">{{ range.join(' → ') }}</output>
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
const { RangePicker } = TimePicker;
</script>

<template>
  <RangePicker :defaultValue="['09:00', '10:00']" />
</template>
```

## format

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
const { RangePicker } = TimePicker;
</script>

<template>
  <RangePicker format="HH:mm:ss" />
</template>
```

## minTime

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
const { RangePicker } = TimePicker;
</script>

<template>
  <RangePicker minTime="09:00" />
</template>
```

## maxTime

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
const { RangePicker } = TimePicker;
</script>

<template>
  <RangePicker maxTime="18:00" />
</template>
```

## labels

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
const { RangePicker } = TimePicker;
</script>

<template>
  <RangePicker :labels="['Office opens', 'Office closes']" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { TimePicker } from 'atelier-ui-vue/time-picker';
const { RangePicker } = TimePicker;
</script>

<template>
  <RangePicker disabled :defaultValue="['09:00', '18:00']" />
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
  <AtTimePicker.RangePicker :defaultValue="['09:30', '10:30']" @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```
