# Drawer

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Drawer } from 'atelier-ui-vue/drawer';
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Drawer title="Projects" :open="open" @close="() => (open = false)">Aurora Studio</Drawer>
</template>
```

## title

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Drawer } from 'atelier-ui-vue/drawer';
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Drawer title="Project settings" :open="open" @close="() => (open = false)">Aurora Studio</Drawer>
</template>
```

## onClose

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Drawer } from 'atelier-ui-vue/drawer';
const open = ref(false);
const result = ref('');
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Drawer
    title="Projects"
    :open="open"
    @close="
      () => {
        open = false;
        result = 'onClose';
      }
    "
  >
    Aurora Studio
  </Drawer>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import { Drawer } from 'atelier-ui-vue/drawer';
const open = ref(false);
const choices = ['left', 'right', 'top', 'bottom'] as const;
const choice = ref(0);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Select
    class="prop-demo__choice"
    label="placement"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Drawer title="Projects" :open="open" @close="() => (open = false)" :placement="choices[choice]">
    Aurora Studio
  </Drawer>
</template>
```

## width

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Drawer } from 'atelier-ui-vue/drawer';
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Drawer title="Projects" :open="open" @close="() => (open = false)" :width="320">Aurora Studio</Drawer>
</template>
```

## maskClosable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Drawer } from 'atelier-ui-vue/drawer';
const open = ref(false);
const enabled = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">maskClosable</Checkbox>
  <Drawer title="Projects" :open="open" @close="() => (open = false)" :maskClosable="enabled">
    Aurora Studio
  </Drawer>
</template>
```

## closeOnEscape

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Drawer } from 'atelier-ui-vue/drawer';
const open = ref(false);
const enabled = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">closeOnEscape</Checkbox>
  <Drawer title="Projects" :open="open" @close="() => (open = false)" :closeOnEscape="enabled">
    Aurora Studio
  </Drawer>
</template>
```

## #default

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Drawer } from 'atelier-ui-vue/drawer';
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Drawer title="Projects" :open="open" @close="() => (open = false)">
    <strong>Aurora Studio</strong>
  </Drawer>
</template>
```

## height

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Drawer } from 'atelier-ui-vue/drawer';
const open = ref(false);
</script>

<template>
  <Button @click="() => (open = true)">Review details</Button>
  <Drawer title="Review" placement="bottom" :height="240" :open="open" @close="() => (open = false)">
    Project details
  </Drawer>
</template>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Drawer as AtDrawer } from 'atelier-ui-vue/drawer';
import { Button as AtButton } from 'atelier-ui-vue/button';
const open = ref(false);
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
  <AtButton @click="open = true">Open</AtButton>
  <AtDrawer title="Sketchbook" v-model:open="open" @update:open="record">Notes and drawings</AtDrawer>
  <output aria-live="polite">update:open × {{ eventCount }} {{ payload }}</output>
</template>
```

## #title

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Drawer as AtDrawer } from 'atelier-ui-vue/drawer';
import { Button as AtButton } from 'atelier-ui-vue/button';
const open = ref(false);
</script>

<template>
  <AtButton @click="open = true">Open</AtButton>
  <AtDrawer title="Sketchbook" v-model:open="open">
    <template #default>Notes and drawings</template>
    <template #title><strong>Project settings</strong></template>
  </AtDrawer>
</template>
```
