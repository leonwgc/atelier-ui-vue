# Pagination

## current

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Pagination } from 'atelier-ui-vue/pagination';
const page = ref(3);
const size = ref(10);
</script>

<template>
  <Pagination
    :current="page"
    :total="80"
    :pageSize="size"
    @change="
      (next, nextSize) => {
        page = next;
        size = nextSize;
      }
    "
  />
</template>
```

## pageSize

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Pagination } from 'atelier-ui-vue/pagination';
const page = ref(1);
const size = ref(5);
</script>

<template>
  <Pagination
    :current="page"
    :total="80"
    :pageSize="size"
    @change="
      (next, nextSize) => {
        page = next;
        size = nextSize;
      }
    "
  />
</template>
```

## total

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Pagination } from 'atelier-ui-vue/pagination';
const page = ref(1);
const size = ref(10);
</script>

<template>
  <Pagination
    :current="page"
    :total="120"
    :pageSize="size"
    @change="
      (next, nextSize) => {
        page = next;
        size = nextSize;
      }
    "
  />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Pagination } from 'atelier-ui-vue/pagination';
const page = ref(1);
const size = ref(10);
const result = ref('');
</script>

<template>
  <Pagination
    :current="page"
    :total="80"
    :pageSize="size"
    @change="
      (next, nextSize) => {
        page = next;
        size = nextSize;
        result = String(next);
      }
    "
  />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## pageSizeOptions

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Pagination } from 'atelier-ui-vue/pagination';
const page = ref(1);
const size = ref(10);
</script>

<template>
  <Pagination
    :current="page"
    :total="80"
    :pageSize="size"
    @change="
      (next, nextSize) => {
        page = next;
        size = nextSize;
      }
    "
    showSizeChanger
    :pageSizeOptions="[2, 5, 10]"
  />
</template>
```

## showSizeChanger

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Pagination } from 'atelier-ui-vue/pagination';
const page = ref(1);
const size = ref(10);
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">showSizeChanger</Checkbox>
  <Pagination
    :current="page"
    :total="80"
    :pageSize="size"
    @change="
      (next, nextSize) => {
        page = next;
        size = nextSize;
      }
    "
    :showSizeChanger="enabled"
  />
</template>
```

## onUpdate:current

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Pagination as AtPagination } from 'atelier-ui-vue/pagination';
const page = ref(1);
const pageSize = ref(8);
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
  <AtPagination
    :total="50"
    showSizeChanger
    :current="page"
    :page-size="pageSize"
    @change="
      (next, size) => {
        page = next;
        pageSize = size;
      }
    "
    @update:current="record"
  />
  <output aria-live="polite">update:current × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:pageSize

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Pagination as AtPagination } from 'atelier-ui-vue/pagination';
const page = ref(1);
const pageSize = ref(8);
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
  <AtPagination
    :total="50"
    showSizeChanger
    :current="page"
    :page-size="pageSize"
    @change="
      (next, size) => {
        page = next;
        pageSize = size;
      }
    "
    @update:pageSize="record"
  />
  <output aria-live="polite">update:pageSize × {{ eventCount }} {{ payload }}</output>
</template>
```
