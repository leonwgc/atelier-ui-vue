# NumberTicker

## value

```vue
<script setup lang="ts">
import { NumberTicker } from 'atelier-ui-vue/number-ticker';
</script>

<template>
  <NumberTicker :value="2048.5" />
</template>
```

## startValue

```vue
<script setup lang="ts">
import { NumberTicker } from 'atelier-ui-vue/number-ticker';
</script>

<template>
  <NumberTicker :value="128.75" :startValue="100" />
</template>
```

## duration

```vue
<script setup lang="ts">
import { NumberTicker } from 'atelier-ui-vue/number-ticker';
</script>

<template>
  <NumberTicker :value="128.75" :duration="900" />
</template>
```

## delay

```vue
<script setup lang="ts">
import { NumberTicker } from 'atelier-ui-vue/number-ticker';
</script>

<template>
  <NumberTicker :value="128.75" :delay="700" />
</template>
```

## decimals

```vue
<script setup lang="ts">
import { NumberTicker } from 'atelier-ui-vue/number-ticker';
</script>

<template>
  <NumberTicker :value="128.75" :decimals="2" />
</template>
```

## locale

```vue
<script setup lang="ts">
import { NumberTicker } from 'atelier-ui-vue/number-ticker';
</script>

<template>
  <NumberTicker :value="128.75" locale="en-US" />
</template>
```

## prefix

```vue
<script setup lang="ts">
import { NumberTicker } from 'atelier-ui-vue/number-ticker';
</script>

<template>
  <NumberTicker :value="128.75" prefix="≈ " />
</template>
```

## suffix

```vue
<script setup lang="ts">
import { NumberTicker } from 'atelier-ui-vue/number-ticker';
</script>

<template>
  <NumberTicker :value="128.75" suffix=" s" />
</template>
```
