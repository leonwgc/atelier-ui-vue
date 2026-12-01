# Transition

## #default

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <AtTransition :in="shown"><strong>Aurora Studio</strong></AtTransition>
</template>
```

## in

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <AtTransition :in="shown">Aurora Studio</AtTransition>
</template>
```

## timeout

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <AtTransition :in="shown" :timeout="900">Aurora Studio</AtTransition>
</template>
```

## appear

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
const enabled = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">appear</Checkbox>
  <AtTransition :in="shown" :appear="enabled">Aurora Studio</AtTransition>
</template>
```

## mountOnEnter

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(false);
const enabled = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">mountOnEnter</Checkbox>
  <AtTransition :in="shown" :mountOnEnter="enabled">Aurora Studio</AtTransition>
</template>
```

## unmountOnExit

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
const enabled = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">unmountOnExit</Checkbox>
  <AtTransition :in="shown" :unmountOnExit="enabled">Aurora Studio</AtTransition>
</template>
```

## animation

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Select } from 'atelier-ui-vue/select';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
const choices = ['slide-up', 'none', 'fade', 'collapse'] as const;
const choice = ref(0);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <Select
    class="prop-demo__choice"
    label="animation"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <AtTransition :in="shown" :animation="choices[choice]">Aurora Studio</AtTransition>
</template>
```

## classNames

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <AtTransition :in="shown" :classNames="{ entered: 'studio-accent' }">Aurora Studio</AtTransition>
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## exit

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <AtTransition exit="Closing panel…" :in="shown">
    <template #default>Aurora Studio</template>
  </AtTransition>
</template>
```

## onEnter

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
const result = ref('');
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <AtTransition :in="shown" @enter="() => (result = 'onEnter')">Aurora Studio</AtTransition>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onEntered

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
const result = ref('');
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <AtTransition :in="shown" @entered="() => (result = 'onEntered')">Aurora Studio</AtTransition>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onExit

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
const result = ref('');
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <AtTransition :in="shown" @exit="() => (result = 'onExit')">Aurora Studio</AtTransition>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onExited

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
const result = ref('');
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <AtTransition :in="shown" @exited="() => (result = 'onExited')">Aurora Studio</AtTransition>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## childrenClassName

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <AtTransition :in="shown" childrenClassName="studio-accent">Aurora Studio</AtTransition>
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## #exit

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
const shown = ref(true);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Toggle</Button>
  <AtTransition :in="shown">
    <template #default>Aurora Studio</template>
    <template #exit><em>Closing…</em></template>
  </AtTransition>
</template>
```
