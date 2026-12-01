# ImagePreviewGroup

## items

```vue
<script setup lang="ts">
import { ImagePreviewGroup, Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <ImagePreviewGroup :items="[swatch, swatch.replace('685cf6', '27816a')]">
    <Image :src="swatch" alt="Violet" :width="80" />
    <Image :src="swatch.replace('685cf6', '27816a')" alt="Mint" :width="80" />
  </ImagePreviewGroup>
</template>
```

## current

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ImagePreviewGroup, Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
const value = ref(1);
</script>

<template>
  <ImagePreviewGroup
    @change="value = $event"
    :items="[swatch, swatch.replace('685cf6', '27816a')]"
    :current="value"
  >
    <Image :src="swatch" alt="Violet" :width="80" />
    <Image :src="swatch.replace('685cf6', '27816a')" alt="Mint" :width="80" />
  </ImagePreviewGroup>
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ImagePreviewGroup, Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
const result = ref('');
</script>

<template>
  <ImagePreviewGroup
    :items="[swatch, swatch.replace('685cf6', '27816a')]"
    @change="(value) => (result = JSON.stringify(value))"
  >
    <Image :src="swatch" alt="Violet" :width="80" />
    <Image :src="swatch.replace('685cf6', '27816a')" alt="Mint" :width="80" />
  </ImagePreviewGroup>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## visible

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { ImagePreviewGroup, Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
const shown = ref(false);
</script>

<template>
  <Button type="button" @click="() => (shown = !shown)">Open / close</Button>
  <ImagePreviewGroup @visibleChange="shown = $event" :visible="shown">
    <Image :src="swatch" alt="Violet" :width="80" />
    <Image :src="swatch.replace('685cf6', '27816a')" alt="Mint" :width="80" />
  </ImagePreviewGroup>
</template>
```

## onVisibleChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { ImagePreviewGroup, Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
const result = ref('');
</script>

<template>
  <ImagePreviewGroup @visibleChange="(value) => (result = JSON.stringify(value))">
    <Image :src="swatch" alt="Violet" :width="80" />
    <Image :src="swatch.replace('685cf6', '27816a')" alt="Mint" :width="80" />
  </ImagePreviewGroup>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## #default

```vue
<script setup lang="ts">
import { ImagePreviewGroup } from 'atelier-ui-vue/image';
</script>

<template>
  <ImagePreviewGroup><strong>Aurora Studio</strong></ImagePreviewGroup>
</template>
```

## onUpdate:current

```vue
<script setup lang="ts">
import { Image as AtImage } from 'atelier-ui-vue/image';
import { ImagePreviewGroup as AtImagePreviewGroup } from 'atelier-ui-vue/image';
import { ref } from 'vue';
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
  <AtImagePreviewGroup @update:current="record">
    <AtImage
      src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%2296%22%3E%3Crect%20width%3D%22160%22%20height%3D%2296%22%20fill%3D%22%23eeeaff%22%2F%3E%3Ccircle%20cx%3D%2259%22%20cy%3D%2243%22%20r%3D%2226%22%20fill%3D%22%23685cf6%22%2F%3E%3Cpath%20d%3D%22M67%2076l27-53%2035%2053z%22%20fill%3D%22%232f9472%22%2F%3E%3C%2Fsvg%3E"
      alt="Atelier shapes"
      width="160"
      height="96"
    />
  </AtImagePreviewGroup>
  <output aria-live="polite">update:current × {{ eventCount }} {{ payload }}</output>
</template>
```

## onUpdate:visible

```vue
<script setup lang="ts">
import { Image as AtImage } from 'atelier-ui-vue/image';
import { ImagePreviewGroup as AtImagePreviewGroup } from 'atelier-ui-vue/image';
import { ref } from 'vue';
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
  <AtImagePreviewGroup @update:visible="record">
    <AtImage
      src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%2296%22%3E%3Crect%20width%3D%22160%22%20height%3D%2296%22%20fill%3D%22%23eeeaff%22%2F%3E%3Ccircle%20cx%3D%2259%22%20cy%3D%2243%22%20r%3D%2226%22%20fill%3D%22%23685cf6%22%2F%3E%3Cpath%20d%3D%22M67%2076l27-53%2035%2053z%22%20fill%3D%22%232f9472%22%2F%3E%3C%2Fsvg%3E"
      alt="Atelier shapes"
      width="160"
      height="96"
    />
  </AtImagePreviewGroup>
  <output aria-live="polite">update:visible × {{ eventCount }} {{ payload }}</output>
</template>
```
