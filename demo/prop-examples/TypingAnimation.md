# TypingAnimation

## words

```vue
<script setup lang="ts">
import { TypingAnimation } from 'atelier-ui-vue/typing-animation';
</script>

<template>
  <TypingAnimation :words="['Design', 'Review', 'Publish']" />
</template>
```

## typeSpeed

```vue
<script setup lang="ts">
import { TypingAnimation } from 'atelier-ui-vue/typing-animation';
</script>

<template>
  <TypingAnimation :words="['Aurora', 'Orion', 'Vega']" :typeSpeed="180" />
</template>
```

## deleteSpeed

```vue
<script setup lang="ts">
import { TypingAnimation } from 'atelier-ui-vue/typing-animation';
</script>

<template>
  <TypingAnimation :words="['Aurora', 'Orion', 'Vega']" :pauseDuration="200" :deleteSpeed="120" />
</template>
```

## pauseDuration

```vue
<script setup lang="ts">
import { TypingAnimation } from 'atelier-ui-vue/typing-animation';
</script>

<template>
  <TypingAnimation :words="['Aurora', 'Orion', 'Vega']" :pauseDuration="300" />
</template>
```

## loop

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { TypingAnimation } from 'atelier-ui-vue/typing-animation';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">loop</Checkbox>
  <TypingAnimation :words="['Aurora', 'Orion', 'Vega']" :loop="enabled" />
</template>
```

## cursor

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { TypingAnimation } from 'atelier-ui-vue/typing-animation';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">cursor</Checkbox>
  <TypingAnimation :words="['Aurora', 'Orion', 'Vega']" :cursor="enabled" />
</template>
```
