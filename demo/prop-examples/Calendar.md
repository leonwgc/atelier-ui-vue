# Calendar

## modelValue

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Calendar } from 'atelier-ui-vue/calendar';
const value = ref(new Date(2026, 4, 12));
</script>

<template>
  <Calendar @change="value = $event" :modelValue="value" />
</template>
```

## defaultValue

```vue
<script setup lang="ts">
import { Calendar } from 'atelier-ui-vue/calendar';
</script>

<template>
  <Calendar :defaultValue="new Date(2026, 4, 12)" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Calendar } from 'atelier-ui-vue/calendar';
const result = ref('');
</script>

<template>
  <Calendar @change="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onPanelChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Calendar } from 'atelier-ui-vue/calendar';
const result = ref('');
</script>

<template>
  <Calendar @panelChange="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onSelect

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Calendar } from 'atelier-ui-vue/calendar';
const result = ref('');
</script>

<template>
  <Calendar @select="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## mode

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Calendar, type CalendarMode } from 'atelier-ui-vue/calendar';
const value = ref<CalendarMode>('year');
</script>

<template>
  <Calendar @panelChange="(_date, mode) => (value = mode)" :mode="value" />
</template>
```

## defaultMode

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Calendar } from 'atelier-ui-vue/calendar';
const choices = ['year', 'month'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="defaultMode"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Calendar :key="choice" :defaultMode="choices[choice]" />
</template>
```

## fullscreen

```vue
<script setup lang="ts">
import { Calendar } from 'atelier-ui-vue/calendar';
</script>

<template>
  <Calendar :fullscreen="false" />
</template>
```

## #cell

```vue
<script setup lang="ts">
import { Calendar } from 'atelier-ui-vue/calendar';
</script>

<template>
  <Calendar>
    <template #cell="{ date, info }">
      <span>{{ date.getDate() }}{{ info.today ? ' ★' : '' }}</span>
    </template>
  </Calendar>
</template>
```

## disabledDate

```vue
<script setup lang="ts">
import { Calendar } from 'atelier-ui-vue/calendar';
</script>

<template>
  <Calendar :disabledDate="(date) => date.getDay() === 0" />
</template>
```

## validRange

```vue
<script setup lang="ts">
import { Calendar } from 'atelier-ui-vue/calendar';
</script>

<template>
  <Calendar
    :defaultValue="new Date(2026, 4, 10)"
    :validRange="[new Date(2026, 4, 1), new Date(2026, 4, 20)]"
  />
</template>
```

## firstDayOfWeek

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Calendar } from 'atelier-ui-vue/calendar';
const choices = [0, 1] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="firstDayOfWeek"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Calendar :firstDayOfWeek="choices[choice]" />
</template>
```

## weekdayLabels

```vue
<script setup lang="ts">
import { Calendar } from 'atelier-ui-vue/calendar';
</script>

<template>
  <Calendar :weekdayLabels="['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']" />
</template>
```

## showToday

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Calendar } from 'atelier-ui-vue/calendar';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showToday</Checkbox>
  <Calendar :showToday="enabled" />
</template>
```

## #header

```vue
<script setup lang="ts">
import { Button } from 'atelier-ui-vue/button';
import { Calendar } from 'atelier-ui-vue/calendar';
</script>

<template>
  <Calendar>
    <template #header="{ value, onChange }">
      <Button @click="() => onChange(new Date(value.getFullYear(), value.getMonth() + 1, 1))">
        {{ value.toLocaleDateString() }}→
      </Button>
    </template>
  </Calendar>
</template>
```

## selectedDates

```vue
<script setup lang="ts">
import { Calendar } from 'atelier-ui-vue/calendar';
</script>

<template>
  <Calendar
    :defaultValue="new Date(2026, 11, 1)"
    :selectedDates="[new Date(2026, 11, 2), new Date(2026, 11, 7)]"
    :fullscreen="false"
  />
</template>
```

## onUpdate:modelValue

```vue
<script setup lang="ts">
import { Calendar as AtCalendar } from 'atelier-ui-vue/calendar';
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
  <AtCalendar :defaultValue="new Date(2025, 3, 3)" @update:modelValue="record" />
  <output aria-live="polite">update:modelValue × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:mode

```vue
<script setup lang="ts">
import { Calendar as AtCalendar } from 'atelier-ui-vue/calendar';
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
  <AtCalendar :defaultValue="new Date(2025, 3, 3)" @update:mode="record" />
  <output aria-live="polite">update:mode × {{ eventCount }} {{ payload }}</output>
</template>
```
