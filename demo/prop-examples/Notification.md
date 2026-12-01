# Notification

## title

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Notification } from 'atelier-ui-vue/notification';
const visible = ref(false);
</script>

<template>
  <Button type="button" @click="() => (visible = !visible)">Preview</Button>
  <template v-if="visible">
    <Notification title="Project settings" @close="() => (visible = false)" />
  </template>
</template>
```

## description

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Notification } from 'atelier-ui-vue/notification';
const visible = ref(false);
</script>

<template>
  <Button type="button" @click="() => (visible = !visible)">Preview</Button>
  <template v-if="visible">
    <Notification title="Project saved" @close="() => (visible = false)" description="Aurora Studio" />
  </template>
</template>
```

## type

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import { Notification } from 'atelier-ui-vue/notification';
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
    <Notification title="Project saved" @close="() => (visible = false)" :type="choices[choice]" />
  </template>
</template>
```

## placement

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import { Notification } from 'atelier-ui-vue/notification';
const visible = ref(false);
const choices = ['bottom-left', 'top-right', 'bottom-right', 'top-left'] as const;
const choice = ref(0);
</script>

<template>
  <Button type="button" @click="() => (visible = !visible)">Preview</Button>
  <Select
    class="prop-demo__choice"
    label="placement"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <template v-if="visible">
    <Notification title="Project saved" @close="() => (visible = false)" :placement="choices[choice]" />
  </template>
</template>
```

## onClose

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Notification } from 'atelier-ui-vue/notification';
const visible = ref(false);
const result = ref('');
</script>

<template>
  <Button type="button" @click="() => (visible = !visible)">Preview</Button>
  <template v-if="visible">
    <Notification
      title="Project saved"
      @close="
        () => {
          visible = false;
          result = 'onClose';
        }
      "
    />
  </template>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## #title

```vue
<script setup lang="ts">
import { Notification as AtNotification } from 'atelier-ui-vue/notification';
</script>

<template>
  <AtNotification title="Saved" description="Your draft is ready." type="success">
    <template #title><strong>Project settings</strong></template>
  </AtNotification>
</template>
```

## #description

```vue
<script setup lang="ts">
import { Notification as AtNotification } from 'atelier-ui-vue/notification';
</script>

<template>
  <AtNotification title="Saved" description="Your draft is ready." type="success">
    <template #description><strong>Notes and drawings</strong></template>
  </AtNotification>
</template>
```
