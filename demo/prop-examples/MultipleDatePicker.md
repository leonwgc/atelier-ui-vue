# MultipleDatePicker

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { DatePicker } from 'atelier-ui-vue/date-picker';
const { MultiplePicker } = DatePicker;
const dates = ref(['2026-12-01']);
</script>

<template>
  <MultiplePicker :modelValue="dates" @change="dates = $event" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { DatePicker } from 'atelier-ui-vue/date-picker';
const { MultiplePicker } = DatePicker;
const dates = ref<string[]>([]);
</script>

<template>
  <MultiplePicker @change="dates = $event" />
  <output aria-live="polite">{{ dates.join(', ') || '—' }}</output>
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
const { MultiplePicker } = DatePicker;
</script>

<template>
  <MultiplePicker :defaultValue="['2026-12-01', '2026-12-05']" />
</template>
```

## label

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
const { MultiplePicker } = DatePicker;
</script>

<template>
  <MultiplePicker label="Workshop dates" />
</template>
```

## disabled

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
const { MultiplePicker } = DatePicker;
</script>

<template>
  <MultiplePicker disabled />
</template>
```

## #cell

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
const { MultiplePicker } = DatePicker;
</script>

<template>
  <MultiplePicker>
    <template #cell="{ date }">
      <template v-if="date.getDate() === 1"><strong>★</strong></template>
      <template v-else></template>
    </template>
  </MultiplePicker>
</template>
```

## disabledDate

```vue
<script setup lang="ts">
import { DatePicker } from 'atelier-ui-vue/date-picker';
const { MultiplePicker } = DatePicker;
</script>

<template>
  <MultiplePicker :disabledDate="(date) => date.getDay() === 0 || date.getDay() === 6" />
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
  <AtDatePicker.MultiplePicker :defaultValue="['2025-04-03']" @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```
