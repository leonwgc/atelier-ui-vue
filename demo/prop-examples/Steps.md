# Steps

## items

```vue
<script setup lang="ts">
import { Steps } from 'atelier-ui-vue/steps';
const items = [{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }];
</script>

<template>
  <Steps :items="items.slice(0, 2).reverse()" />
</template>
```

## current

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Steps } from 'atelier-ui-vue/steps';
const items = [{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }];
const value = ref(1);
</script>

<template>
  <Button type="button" @click="() => (value = 0)">Reset</Button>
  <Steps :items="items" @change="value = $event" :current="value" />
</template>
```

## direction

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Steps } from 'atelier-ui-vue/steps';
const items = [{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }];
const choices = ['vertical', 'horizontal'] as const;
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
  <Steps :items="items" :direction="choices[choice]" />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Steps } from 'atelier-ui-vue/steps';
const items = [{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }];
const result = ref('');
</script>

<template>
  <Steps :items="items" @change="(value) => (result = JSON.stringify(value))" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## #title

```vue
<script setup lang="ts">
import { Steps as AtSteps } from 'atelier-ui-vue/steps';
</script>

<template>
  <AtSteps :current="1" :items="[{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }]">
    <template #title="{ item, index }">
      <strong>{{ index + 1 }}. {{ item.title }}</strong>
    </template>
  </AtSteps>
</template>
```

## #description

```vue
<script setup lang="ts">
import { Steps as AtSteps } from 'atelier-ui-vue/steps';
</script>

<template>
  <AtSteps :current="1" :items="[{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }]">
    <template #description="{ item }">
      <strong>Prepare {{ item.title }}</strong>
    </template>
  </AtSteps>
</template>
```
