# Watermark

## content

```vue
<script setup lang="ts">
import { Watermark } from 'atelier-ui-vue/watermark';
</script>

<template>
  <Watermark :content="['Aurora', 'Internal']">
    <div :style="{ minHeight: 160 }">Aurora Studio</div>
  </Watermark>
</template>
```

## image

```vue
<script setup lang="ts">
import { Watermark } from 'atelier-ui-vue/watermark';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <Watermark content="Studio" :image="swatch">
    <div :style="{ minHeight: 160 }">Aurora Studio</div>
  </Watermark>
</template>
```

## width

```vue
<script setup lang="ts">
import { Watermark } from 'atelier-ui-vue/watermark';
</script>

<template>
  <Watermark content="Studio" :width="90">
    <div :style="{ minHeight: 160 }">Aurora Studio</div>
  </Watermark>
</template>
```

## height

```vue
<script setup lang="ts">
import { Watermark } from 'atelier-ui-vue/watermark';
</script>

<template>
  <Watermark content="Studio" :height="48">
    <div :style="{ minHeight: 160 }">Aurora Studio</div>
  </Watermark>
</template>
```

## rotate

```vue
<script setup lang="ts">
import { Watermark } from 'atelier-ui-vue/watermark';
</script>

<template>
  <Watermark content="Studio" :rotate="-45">
    <div :style="{ minHeight: 160 }">Aurora Studio</div>
  </Watermark>
</template>
```

## zIndex

```vue
<script setup lang="ts">
import { Watermark } from 'atelier-ui-vue/watermark';
</script>

<template>
  <Watermark content="Studio" :zIndex="1400">
    <div :style="{ minHeight: 160 }">Aurora Studio</div>
  </Watermark>
</template>
```

## gap

```vue
<script setup lang="ts">
import { Watermark } from 'atelier-ui-vue/watermark';
</script>

<template>
  <Watermark content="Studio" :gap="[24, 24]">
    <div :style="{ minHeight: 160 }">Aurora Studio</div>
  </Watermark>
</template>
```

## offset

```vue
<script setup lang="ts">
import { Watermark } from 'atelier-ui-vue/watermark';
</script>

<template>
  <Watermark content="Studio" :offset="[8, 16]">
    <div :style="{ minHeight: 160 }">Aurora Studio</div>
  </Watermark>
</template>
```

## font

```vue
<script setup lang="ts">
import { Watermark } from 'atelier-ui-vue/watermark';
</script>

<template>
  <Watermark content="Studio" :font="{ color: 'rgba(104, 92, 246, .4)', fontSize: 18 }">
    <div :style="{ minHeight: 160 }">Aurora Studio</div>
  </Watermark>
</template>
```

## fullscreen

```vue
<script setup lang="ts">
import { Watermark } from 'atelier-ui-vue/watermark';
</script>

<template>
  <Watermark content="Studio" fullscreen><div :style="{ minHeight: 160 }">Aurora Studio</div></Watermark>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Watermark } from 'atelier-ui-vue/watermark';
</script>

<template>
  <Watermark content="Studio"><strong>Aurora Studio</strong></Watermark>
</template>
```
