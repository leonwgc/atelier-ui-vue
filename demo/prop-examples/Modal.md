# Modal

## open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Modal title="Projects" :open="open" @close="() => (open = false)" @ok="() => (open = false)">
    Aurora Studio
  </Modal>
</template>
```

## title

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Modal title="Project settings" :open="open" @close="() => (open = false)" @ok="() => (open = false)">
    Aurora Studio
  </Modal>
</template>
```

## description

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Modal
    title="Projects"
    :open="open"
    @close="() => (open = false)"
    @ok="() => (open = false)"
    description="Aurora Studio"
  >
    Aurora Studio
  </Modal>
</template>
```

## onClose

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
const result = ref('');
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Modal
    title="Projects"
    :open="open"
    @close="
      () => {
        open = false;
        result = 'onClose';
      }
    "
    @ok="() => (open = false)"
  >
    Aurora Studio
  </Modal>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onOk

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
const result = ref('');
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Modal
    title="Projects"
    :open="open"
    @close="() => (open = false)"
    @ok="
      () => {
        open = false;
        result = 'onOk';
      }
    "
  >
    Aurora Studio
  </Modal>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## okText

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Modal
    title="Projects"
    :open="open"
    @close="() => (open = false)"
    @ok="() => (open = false)"
    okText="Publish"
  >
    Aurora Studio
  </Modal>
</template>
```

## cancelText

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Modal
    title="Projects"
    :open="open"
    @close="() => (open = false)"
    @ok="() => (open = false)"
    cancelText="Keep draft"
  >
    Aurora Studio
  </Modal>
</template>
```

## confirmLoading

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
const enabled = ref(true);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">confirmLoading</Checkbox>
  <Modal
    title="Projects"
    :open="open"
    @close="() => (open = false)"
    @ok="() => (open = false)"
    :confirmLoading="enabled"
  >
    Aurora Studio
  </Modal>
</template>
```

## footer

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Modal
    footer="Saved to the studio"
    title="Projects"
    :open="open"
    @close="() => (open = false)"
    @ok="() => (open = false)"
  >
    <template #default>Aurora Studio</template>
  </Modal>
</template>
```

## maskClosable

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
const enabled = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">maskClosable</Checkbox>
  <Modal
    title="Projects"
    :open="open"
    @close="() => (open = false)"
    @ok="() => (open = false)"
    :maskClosable="enabled"
  >
    Aurora Studio
  </Modal>
</template>
```

## closeOnEscape

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
const enabled = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">closeOnEscape</Checkbox>
  <Modal
    title="Projects"
    :open="open"
    @close="() => (open = false)"
    @ok="() => (open = false)"
    :closeOnEscape="enabled"
  >
    Aurora Studio
  </Modal>
</template>
```

## width

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Modal
    title="Projects"
    :open="open"
    @close="() => (open = false)"
    @ok="() => (open = false)"
    :width="320"
  >
    Aurora Studio
  </Modal>
</template>
```

## #default

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Modal title="Projects" :open="open" @close="() => (open = false)" @ok="() => (open = false)">
    <strong>Aurora Studio</strong>
  </Modal>
</template>
```

## #footer

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Modal } from 'atelier-ui-vue/modal';
const open = ref(false);
</script>

<template>
  <Button type="button" @click="() => (open = !open)">Open</Button>
  <Modal title="Projects" :open="open" @close="() => (open = false)" @ok="() => (open = false)">
    <template #default>Aurora Studio</template>
    <template #footer><small>Aurora Studio</small></template>
  </Modal>
</template>
```

## onUpdate:open

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Modal as AtModal } from 'atelier-ui-vue/modal';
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
  <AtModal title="Sketchbook" v-model:open="open" @update:open="record">Notes and drawings</AtModal>
  <output aria-live="polite">update:open × {{ eventCount }} {{ payload }}</output>
</template>
```

## #title

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Modal as AtModal } from 'atelier-ui-vue/modal';
import { Button as AtButton } from 'atelier-ui-vue/button';
const open = ref(false);
</script>

<template>
  <AtButton @click="open = true">Open</AtButton>
  <AtModal title="Sketchbook" v-model:open="open">
    <template #default>Notes and drawings</template>
    <template #title><strong>Project settings</strong></template>
  </AtModal>
</template>
```

## #description

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Modal as AtModal } from 'atelier-ui-vue/modal';
import { Button as AtButton } from 'atelier-ui-vue/button';
const open = ref(false);
</script>

<template>
  <AtButton @click="open = true">Open</AtButton>
  <AtModal title="Sketchbook" v-model:open="open">
    <template #default>Notes and drawings</template>
    <template #description><strong>Notes and drawings</strong></template>
  </AtModal>
</template>
```
