# Tour

## steps

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Tour
    :steps="[...steps, { title: 'Publish', description: 'Ready to share' }]"
    :open="open"
    @close="() => (open = false)"
    @finish="() => (open = false)"
  />
</template>
```

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Tour :steps="steps" :open="open" @close="() => (open = false)" @finish="() => (open = false)" />
</template>
```

## onClose

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
const result = ref('');
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Tour
    :steps="steps"
    :open="open"
    @close="
      () => {
        open = false;
        result = 'onClose';
      }
    "
    @finish="() => (open = false)"
  />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onFinish

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
const result = ref('');
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Tour
    :steps="steps"
    :open="open"
    @close="() => (open = false)"
    @finish="
      () => {
        open = false;
        result = 'onFinish';
      }
    "
  />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## current

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
const value = ref(1);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Tour
    :steps="steps"
    :open="open"
    @close="() => (open = false)"
    @finish="() => (open = false)"
    @change="value = $event"
    :current="value"
  />
</template>
```

## defaultCurrent

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Tour
    :steps="steps"
    :open="open"
    @close="() => (open = false)"
    @finish="() => (open = false)"
    :defaultCurrent="1"
  />
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
const result = ref('');
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Tour
    :steps="steps"
    :open="open"
    @close="() => (open = false)"
    @finish="() => (open = false)"
    @change="(value) => (result = JSON.stringify(value))"
  />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## mask

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
const enabled = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">mask</Checkbox>
  <Tour
    :steps="steps"
    :open="open"
    @close="() => (open = false)"
    @finish="() => (open = false)"
    :mask="enabled"
  />
</template>
```

## type

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
const choices = ['primary', 'default'] as const;
const choice = ref(0);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Select
    class="prop-demo__choice"
    label="type"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Tour
    :steps="steps"
    :open="open"
    @close="() => (open = false)"
    @finish="() => (open = false)"
    :type="choices[choice]"
  />
</template>
```

## arrow

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
const target = ref<HTMLButtonElement | null>(null);
const enabled = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Button type="button" ref="target">Studio</Button>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">arrow</Checkbox>
  <Tour
    :steps="[{ title: 'Studio', target }]"
    :open="open"
    @close="() => (open = false)"
    @finish="() => (open = false)"
    :arrow="enabled"
  />
</template>
```

## gap

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
const target = ref<HTMLButtonElement | null>(null);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Button type="button" ref="target">Studio</Button>
  <Tour
    :steps="[{ title: 'Studio', target }]"
    :open="open"
    @close="() => (open = false)"
    @finish="() => (open = false)"
    :gap="16"
  />
</template>
```

## radius

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
const target = ref<HTMLButtonElement | null>(null);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Button type="button" ref="target">Studio</Button>
  <Tour
    :steps="[{ title: 'Studio', target }]"
    :open="open"
    @close="() => (open = false)"
    @finish="() => (open = false)"
    :radius="16"
  />
</template>
```

## closable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
const enabled = ref(true);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">closable</Checkbox>
  <Tour
    :steps="steps"
    :open="open"
    @close="() => (open = false)"
    @finish="() => (open = false)"
    :closable="enabled"
  />
</template>
```

## #indicators

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Tour :steps="steps" :open="open" @close="() => (open = false)" @finish="() => (open = false)">
    <template #indicators="{ current: index, total }">
      <b>{{ index + 1 }}/ {{ total }}</b>
    </template>
  </Tour>
</template>
```

## zIndex

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Tour
    :steps="steps"
    :open="open"
    @close="() => (open = false)"
    @finish="() => (open = false)"
    :zIndex="1400"
  />
</template>
```

## scrollIntoViewOptions

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
const target = ref<HTMLButtonElement | null>(null);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Button type="button" ref="target">Studio</Button>
  <Tour
    :steps="[{ title: 'Studio', target }]"
    :open="open"
    @close="() => (open = false)"
    @finish="() => (open = false)"
    :scrollIntoViewOptions="{ block: 'center' }"
  />
</template>
```

## class

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Tour } from 'atelier-ui-vue/tour';
const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Tour
    :steps="steps"
    :open="open"
    @close="() => (open = false)"
    @finish="() => (open = false)"
    class="studio-accent"
  />
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tour as AtTour } from 'atelier-ui-vue/tour';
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
  <AtTour
    :steps="[
      { title: 'Sketchbook', description: 'Start a new draft.' },
      { title: 'Review', description: 'Read your notes.' },
    ]"
    v-model:open="open"
    @update:open="record"
  />
  <output aria-live="polite">update:open × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:current

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tour as AtTour } from 'atelier-ui-vue/tour';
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
  <AtTour
    :steps="[
      { title: 'Sketchbook', description: 'Start a new draft.' },
      { title: 'Review', description: 'Read your notes.' },
    ]"
    v-model:open="open"
    @update:current="record"
  />
  <output aria-live="polite">update:current × {{ eventCount }} {{ payload }}</output>
</template>
```

## #cover

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tour as AtTour } from 'atelier-ui-vue/tour';
import { Button as AtButton } from 'atelier-ui-vue/button';
const open = ref(false);
</script>

<template>
  <AtButton @click="open = true">Open</AtButton>
  <AtTour
    :steps="[
      { title: 'Sketchbook', description: 'Start a new draft.' },
      { title: 'Review', description: 'Read your notes.' },
    ]"
    v-model:open="open"
  >
    <template #cover><strong>Aurora Studio</strong></template>
  </AtTour>
</template>
```

## #title

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tour as AtTour } from 'atelier-ui-vue/tour';
import { Button as AtButton } from 'atelier-ui-vue/button';
const open = ref(false);
</script>

<template>
  <AtButton @click="open = true">Open</AtButton>
  <AtTour
    :steps="[
      { title: 'Sketchbook', description: 'Start a new draft.' },
      { title: 'Review', description: 'Read your notes.' },
    ]"
    v-model:open="open"
  >
    <template #title="{ step, current }">
      <strong>{{ current + 1 }}. {{ step.title }}</strong>
    </template>
  </AtTour>
</template>
```

## #description

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tour as AtTour } from 'atelier-ui-vue/tour';
import { Button as AtButton } from 'atelier-ui-vue/button';
const open = ref(false);
</script>

<template>
  <AtButton @click="open = true">Open</AtButton>
  <AtTour
    :steps="[
      { title: 'Sketchbook', description: 'Start a new draft.' },
      { title: 'Review', description: 'Read your notes.' },
    ]"
    v-model:open="open"
  >
    <template #description="{ step }">
      <strong>{{ step.description }}</strong>
    </template>
  </AtTour>
</template>
```

## #prevButton

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tour as AtTour } from 'atelier-ui-vue/tour';
import { Button as AtButton } from 'atelier-ui-vue/button';
const open = ref(false);
</script>

<template>
  <AtButton @click="open = true">Open</AtButton>
  <AtTour
    :steps="[
      { title: 'Sketchbook', description: 'Start a new draft.' },
      { title: 'Review', description: 'Read your notes.' },
    ]"
    v-model:open="open"
  >
    <template #prevButton><strong>← Back</strong></template>
  </AtTour>
</template>
```

## #nextButton

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Tour as AtTour } from 'atelier-ui-vue/tour';
import { Button as AtButton } from 'atelier-ui-vue/button';
const open = ref(false);
</script>

<template>
  <AtButton @click="open = true">Open</AtButton>
  <AtTour
    :steps="[
      { title: 'Sketchbook', description: 'Start a new draft.' },
      { title: 'Review', description: 'Read your notes.' },
    ]"
    v-model:open="open"
  >
    <template #nextButton><strong>Continue →</strong></template>
  </AtTour>
</template>
```
