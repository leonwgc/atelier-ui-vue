# Locale

## createLocale

```vue
<script setup lang="ts">
import { createLocale, enUS } from 'atelier-ui-vue/locale';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Empty } from 'atelier-ui-vue/empty';
const pack = createLocale('studio', { 'common.noData': 'No studio projects' }, enUS);
</script>

<template>
  <ConfigProvider :locale="pack"><Empty /></ConfigProvider>
</template>
```

## createTranslator

```vue
<script setup lang="ts">
import { createTranslator, enUS } from 'atelier-ui-vue/locale';
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
const total = ref(12);
const t = createTranslator(enUS.messages);
</script>

<template>
  <Button @click="total++">Add project</Button>
  <output>{{ t('pagination.total', { total }) }}</output>
</template>
```

## enUS

```vue
<script setup lang="ts">
import { enUS } from 'atelier-ui-vue/locale';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Empty } from 'atelier-ui-vue/empty';
</script>

<template>
  <ConfigProvider :locale="enUS"><Empty /></ConfigProvider>
</template>
```

## locales

```vue
<script setup lang="ts">
import { locales } from 'atelier-ui-vue/locale';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Empty } from 'atelier-ui-vue/empty';
import { ref } from 'vue';
import { Segmented } from 'atelier-ui-vue/segmented';
const selected = ref('en-US');
</script>

<template>
  <Segmented v-model="selected" :options="Object.keys(locales)" />
  <ConfigProvider :locale="locales[selected]"><Empty /></ConfigProvider>
</template>
```

## useLocale

```vue
<script setup lang="ts">
import { useLocale } from 'atelier-ui-vue/locale';
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
const total = ref(12);
const { t } = useLocale();
</script>

<template>
  <Button @click="total++">Add project</Button>
  <output>{{ t('pagination.total', { total }) }}</output>
</template>
```

## zhCN

```vue
<script setup lang="ts">
import { zhCN } from 'atelier-ui-vue/locale';
import { ConfigProvider } from 'atelier-ui-vue/config-provider';
import { Empty } from 'atelier-ui-vue/empty';
</script>

<template>
  <ConfigProvider :locale="zhCN"><Empty /></ConfigProvider>
</template>
```
