# App

## #default

```vue
<script setup lang="ts">
import { App, useApp } from 'atelier-ui-vue/app';
import { Button } from 'atelier-ui-vue/button';
defineOptions({ name: 'ScopedStudio' });
const props = defineProps<{ inside?: boolean }>();
const app = props.inside ? useApp() : undefined;
</script>

<template>
  <Button v-if="inside" @click="app?.message.success('Saved')">Save draft</Button>
  <App v-else><ScopedStudio inside /></App>
</template>
```

## component

```vue
<script setup lang="ts">
import { App, useApp } from 'atelier-ui-vue/app';
import { Button } from 'atelier-ui-vue/button';
defineOptions({ name: 'ScopedStudio' });
const props = defineProps<{ inside?: boolean }>();
const app = props.inside ? useApp() : undefined;
</script>

<template>
  <Button v-if="inside" @click="app?.message.success('Saved')">Save without a wrapper</Button>
  <App v-else :component="false"><ScopedStudio inside /></App>
</template>
```

## message

```vue
<script setup lang="ts">
import { App, useApp } from 'atelier-ui-vue/app';
import { Button } from 'atelier-ui-vue/button';
defineOptions({ name: 'ScopedStudio' });
const props = defineProps<{ inside?: boolean }>();
const app = props.inside ? useApp() : undefined;
</script>

<template>
  <Button v-if="inside" @click="app?.message.success('Saved')">Show message for 1.2 seconds</Button>
  <App v-else :message="{ duration: 1200 }"><ScopedStudio inside /></App>
</template>
```

## notification

```vue
<script setup lang="ts">
import { App, useApp } from 'atelier-ui-vue/app';
import { Button } from 'atelier-ui-vue/button';
defineOptions({ name: 'ScopedStudio' });
const props = defineProps<{ inside?: boolean }>();
const app = props.inside ? useApp() : undefined;
</script>

<template>
  <Button v-if="inside" @click="app?.notification.info({ title: 'Build complete' })">
    Show notification
  </Button>
  <App v-else :notification="{ placement: 'bottom-left', duration: 5000 }"><ScopedStudio inside /></App>
</template>
```
