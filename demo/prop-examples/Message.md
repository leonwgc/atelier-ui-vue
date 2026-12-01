# Message

## type

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import { Message } from 'atelier-ui-vue/message';
const visible = ref(false);
const choices = ['success', 'error', 'warning', 'info'] as const;
const choice = ref(0);
</script>

<template>
  <Button type="button" @click="() => (visible = !visible)">Preview</Button>
  <Select
    class="prop-demo__choice"
    label="type"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <template v-if="visible">
    <Message content="Saved" @close="() => (visible = false)" :type="choices[choice]" />
  </template>
</template>
```

## content

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Message } from 'atelier-ui-vue/message';
const visible = ref(false);
</script>

<template>
  <Button type="button" @click="() => (visible = !visible)">Preview</Button>
  <template v-if="visible">
    <Message content="Studio updated" @close="() => (visible = false)" />
  </template>
</template>
```

## duration

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Message } from 'atelier-ui-vue/message';
const visible = ref(false);
</script>

<template>
  <Button type="button" @click="() => (visible = !visible)">Preview</Button>
  <template v-if="visible">
    <Message content="Saved" @close="() => (visible = false)" :duration="1500" />
  </template>
</template>
```

## onClose

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Message } from 'atelier-ui-vue/message';
const visible = ref(false);
const result = ref('');
</script>

<template>
  <Button type="button" @click="() => (visible = !visible)">Preview</Button>
  <template v-if="visible"><Message content="Saved" @close="() => (result = 'onClose')" /></template>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Message as AtMessage } from 'atelier-ui-vue/message';
</script>

<template>
  <AtMessage type="success" content="Saved" :duration="0">
    <template #default><strong>Aurora Studio</strong></template>
  </AtMessage>
</template>
```
