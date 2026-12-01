# ConfigProvider

## colorScheme

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Button } from 'atelier-ui-vue/button';
const choices = ['dark', 'light'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="colorScheme"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <ConfigProvider :colorScheme="choices[choice]">
    <Button variant="primary">Aurora</Button>
  </ConfigProvider>
</template>
```

## #default

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Pagination } from 'atelier-ui-vue/pagination';
import { Button } from 'atelier-ui-vue/button';
const page = ref(1);
</script>

<template>
  <ConfigProvider>
    <Pagination :current="page" :pageSize="10" :total="24" @change="page = $event" />
    <Button variant="primary">Studio</Button>
  </ConfigProvider>
</template>
```

## prefixCls

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Pagination } from 'atelier-ui-vue/pagination';
const page = ref(1);
</script>

<template>
  <ConfigProvider prefixCls="studio">
    <Pagination :current="page" :pageSize="10" :total="24" @change="page = $event" />
  </ConfigProvider>
</template>

<style>
.studio-config {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## direction

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Pagination } from 'atelier-ui-vue/pagination';
const page = ref(1);
const choices = ['rtl', 'ltr'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="direction"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <ConfigProvider :direction="choices[choice]">
    <Pagination :current="page" :pageSize="10" :total="24" @change="page = $event" />
  </ConfigProvider>
</template>
```

## size

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Button } from 'atelier-ui-vue/button';
const choices = ['small', 'middle', 'large'] as const;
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
  <ConfigProvider :size="choices[choice]"><Button>Studio</Button></ConfigProvider>
</template>
```

## locale

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Pagination } from 'atelier-ui-vue/pagination';
const page = ref(1);
</script>

<template>
  <ConfigProvider locale="en-US">
    <Pagination :current="page" :pageSize="10" :total="24" @change="page = $event" />
  </ConfigProvider>
</template>
```

## locales

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Pagination } from 'atelier-ui-vue/pagination';
import { enUS } from 'atelier-ui-vue/locale';
const page = ref(1);
</script>

<template>
  <ConfigProvider locale="studio" :locales="{ studio: { ...enUS, locale: 'studio' } }">
    <Pagination :current="page" :pageSize="10" :total="24" @change="page = $event" />
  </ConfigProvider>
</template>
```

## messages

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Pagination } from 'atelier-ui-vue/pagination';
const page = ref(1);
</script>

<template>
  <ConfigProvider :messages="{ 'pagination.total': 'Records: {total}' }">
    <Pagination :current="page" :pageSize="10" :total="24" @change="page = $event" />
  </ConfigProvider>
</template>
```

## theme

```vue
<script setup lang="ts">
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Button } from 'atelier-ui-vue/button';
</script>

<template>
  <ConfigProvider :theme="{ primaryColor: '#27816a' }">
    <Button variant="primary">Aurora</Button>
  </ConfigProvider>
</template>
```
