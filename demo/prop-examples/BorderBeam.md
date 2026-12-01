# BorderBeam

## #default

```vue
<script setup lang="ts">
import { BorderBeam } from 'atelier-ui-vue/border-beam';
</script>

<template>
  <BorderBeam><strong>Aurora Studio</strong></BorderBeam>
</template>
```

## color

```vue
<script setup lang="ts">
import { BorderBeam } from 'atelier-ui-vue/border-beam';
</script>

<template>
  <BorderBeam color="#27816a">Aurora Studio</BorderBeam>
</template>
```

## duration

```vue
<script setup lang="ts">
import { BorderBeam } from 'atelier-ui-vue/border-beam';
</script>

<template>
  <BorderBeam :duration="3">Aurora Studio</BorderBeam>
</template>
```

## paused

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { BorderBeam } from 'atelier-ui-vue/border-beam';
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">paused</Checkbox>
  <BorderBeam :paused="enabled">Aurora Studio</BorderBeam>
</template>
```

## class

```vue
<script setup lang="ts">
import { BorderBeam } from 'atelier-ui-vue/border-beam';
</script>

<template>
  <BorderBeam class="studio-accent">Aurora Studio</BorderBeam>
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```
