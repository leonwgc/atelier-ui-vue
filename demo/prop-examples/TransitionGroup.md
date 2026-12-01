# TransitionGroup

## #default

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { TransitionGroup as AtTransitionGroup } from 'atelier-ui-vue/transition-group';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const showOrion = ref(true);
</script>

<template>
  <Button type="button" @click="() => (showOrion = !showOrion)">Toggle Orion</Button>
  <AtTransitionGroup>
    <AtTransition key="aurora">Aurora</AtTransition>
    <template v-if="showOrion">
      <AtTransition key="orion" animation="slide-up">Orion</AtTransition>
    </template>
  </AtTransitionGroup>
</template>
```

## class

```vue
<script setup lang="ts">
import { TransitionGroup as AtTransitionGroup } from 'atelier-ui-vue/transition-group';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
</script>

<template>
  <AtTransitionGroup class="studio-accent">
    <AtTransition key="aurora" appear>Aurora</AtTransition>
  </AtTransitionGroup>
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```
