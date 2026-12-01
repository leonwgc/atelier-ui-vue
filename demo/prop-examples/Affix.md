# Affix

## offsetTop

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Affix } from 'atelier-ui-vue/affix';
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>↓</p>
    <Affix :target="() => scrollBox ?? viewport" :offsetTop="32">
      <Button type="button">Studio</Button>
    </Affix>
    <div :style="{ height: 240 }">Aurora Studio</div>
  </div>
</template>
```

## offsetBottom

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Affix } from 'atelier-ui-vue/affix';
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <div :style="{ height: 200 }">↓</div>
    <Affix :target="() => scrollBox ?? viewport" :offsetBottom="16">
      <Button type="button">Studio</Button>
    </Affix>
    <p>Aurora Studio</p>
  </div>
</template>
```

## target

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Affix } from 'atelier-ui-vue/affix';
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>↓</p>
    <Affix :target="() => scrollBox ?? viewport"><Button type="button">Studio</Button></Affix>
    <div :style="{ height: 240 }">Aurora Studio</div>
  </div>
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Affix } from 'atelier-ui-vue/affix';
const result = ref('');
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>↓</p>
    <Affix :target="() => scrollBox ?? viewport" @change="(value) => (result = JSON.stringify(value))">
      <Button type="button">Studio</Button>
    </Affix>
    <div :style="{ height: 240 }">Aurora Studio</div>
  </div>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## #default

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Affix } from 'atelier-ui-vue/affix';
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>↓</p>
    <Affix :target="() => scrollBox ?? viewport"><strong>Aurora Studio</strong></Affix>
    <div :style="{ height: 240 }">Aurora Studio</div>
  </div>
</template>
```
