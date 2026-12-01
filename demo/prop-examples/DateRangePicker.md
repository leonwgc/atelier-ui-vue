# DateRangePicker

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { DatePicker, type DateRange } from 'atelier-ui-vue/date-picker';
const { RangePicker } = DatePicker;
const range = ref<DateRange>(['2026-12-01', '2026-12-15']);
</script>

<template>
  <RangePicker :modelValue="range" @change="range = $event" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { DatePicker, type DateRange } from 'atelier-ui-vue/date-picker';
const { RangePicker } = DatePicker;
const dates = ref<DateRange>(['', '']);
</script>

<template>
  <RangePicker @change="dates = $event" />
  <output aria-live="polite">{{ dates.join(' → ') }}</output>
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
const { RangePicker } = DatePicker;
</script>

<template>
  <RangePicker :defaultValue="['2026-12-01', '2026-12-15']" />
</template>
```

## min

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
const { RangePicker } = DatePicker;
</script>

<template>
  <RangePicker min="2026-12-01" />
</template>
```

## max

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
const { RangePicker } = DatePicker;
</script>

<template>
  <RangePicker max="2026-12-31" />
</template>
```

## labels

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
const { RangePicker } = DatePicker;
</script>

<template>
  <RangePicker :labels="['Check-in', 'Check-out']" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
const { RangePicker } = DatePicker;
</script>

<template>
  <RangePicker disabled :defaultValue="['2026-12-01', '2026-12-15']" />
</template>
```

## picker

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
const { RangePicker } = DatePicker;
</script>

<template>
  <RangePicker picker="month" />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { DatePicker as AtDatePicker } from 'atelier-ui-vue/date-picker';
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
  <AtDatePicker.RangePicker :defaultValue="['2025-04-03', '2025-04-08']" @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```
