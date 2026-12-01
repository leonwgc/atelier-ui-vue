# Image

## src

```vue
<script setup lang="ts">
import { Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <Image :src="swatch.replace('685cf6', '27816a')" alt="Violet swatch" :width="120" />
</template>
```

## alt

```vue
<script setup lang="ts">
import { Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <Image :src="swatch" alt="Violet studio logo" :width="120" />
</template>
```

## preview

```vue
<script setup lang="ts">
import { Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <Image :src="swatch" alt="Violet swatch" :width="120" :preview="false" />
</template>
```

## fallback

```vue
<script setup lang="ts">
import { Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <Image src="data:image/png;base64,AA==" alt="Violet swatch" :width="120" :fallback="swatch" />
</template>
```

## placeholder

```vue
<script setup lang="ts">
import { Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <Image placeholder="Loading image…" :src="swatch" alt="Violet swatch" :width="120"></Image>
</template>
```

## fit

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
const choices = [
  'contain',
  '-moz-initial',
  'inherit',
  'initial',
  'revert',
  'revert-layer',
  'unset',
  'none',
  'cover',
  'fill',
  'scale-down',
] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="fit"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Image :src="swatch" alt="Violet swatch" :width="100" :height="100" :fit="choices[choice]" />
</template>
```

## rounded

```vue
<script setup lang="ts">
import { Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <Image :src="swatch" alt="Violet swatch" :width="120" :rounded="24" />
</template>
```

## onPreviewOpen

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
const result = ref('');
</script>

<template>
  <Image
    :src="swatch"
    alt="Violet swatch"
    :width="120"
    @previewOpen="() => (result = 'onPreviewOpen')"
  />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## width

```vue
<script setup lang="ts">
import { Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <Image :src="swatch" alt="Violet swatch" :width="320" />
</template>
```

## height

```vue
<script setup lang="ts">
import { Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <Image :src="swatch" alt="Violet swatch" :width="120" :height="96" />
</template>
```

## #placeholder

```vue
<script setup lang="ts">
import { Image } from 'atelier-ui-vue/image';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <Image :src="swatch" alt="Violet swatch" :width="120">
    <template #placeholder><span>Loading…</span></template>
  </Image>
</template>
```

## loading

```vue
<script setup lang="ts">
import { Image as AtImage } from 'atelier-ui-vue/image';
</script>

<template>
  <AtImage
    src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%2296%22%3E%3Crect%20width%3D%22160%22%20height%3D%2296%22%20fill%3D%22%23eeeaff%22%2F%3E%3Ccircle%20cx%3D%2259%22%20cy%3D%2243%22%20r%3D%2226%22%20fill%3D%22%23685cf6%22%2F%3E%3Cpath%20d%3D%22M67%2076l27-53%2035%2053z%22%20fill%3D%22%232f9472%22%2F%3E%3C%2Fsvg%3E"
    alt="Atelier shapes"
    :width="160"
    :height="96"
    loading="lazy"
  />
</template>
```

## onError

```vue
<script setup lang="ts">
import { Image as AtImage } from 'atelier-ui-vue/image';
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
  <AtImage
    alt="Atelier shapes"
    :width="160"
    :height="96"
    src="data:image/png;base64,invalid"
    @error="record"
  />
  <output aria-live="polite">error × {{ eventCount }} {{ payload }}</output>
</template>
```

## onLoad

```vue
<script setup lang="ts">
import { Image as AtImage } from 'atelier-ui-vue/image';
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
  <AtImage
    src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%2296%22%3E%3Crect%20width%3D%22160%22%20height%3D%2296%22%20fill%3D%22%23eeeaff%22%2F%3E%3Ccircle%20cx%3D%2259%22%20cy%3D%2243%22%20r%3D%2226%22%20fill%3D%22%23685cf6%22%2F%3E%3Cpath%20d%3D%22M67%2076l27-53%2035%2053z%22%20fill%3D%22%232f9472%22%2F%3E%3C%2Fsvg%3E"
    alt="Atelier shapes"
    :width="160"
    :height="96"
    @load="record"
  />
  <output aria-live="polite">load × {{ eventCount }} {{ payload }}</output>
</template>
```

## onVisibleChange

```vue
<script setup lang="ts">
import { Image as AtImage } from 'atelier-ui-vue/image';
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
  <AtImage
    src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%2296%22%3E%3Crect%20width%3D%22160%22%20height%3D%2296%22%20fill%3D%22%23eeeaff%22%2F%3E%3Ccircle%20cx%3D%2259%22%20cy%3D%2243%22%20r%3D%2226%22%20fill%3D%22%23685cf6%22%2F%3E%3Cpath%20d%3D%22M67%2076l27-53%2035%2053z%22%20fill%3D%22%232f9472%22%2F%3E%3C%2Fsvg%3E"
    alt="Atelier shapes"
    :width="160"
    :height="96"
    @visibleChange="record"
  />
  <output aria-live="polite">visibleChange × {{ eventCount }} {{ payload }}</output>
</template>
```

## #mask

```vue
<script setup lang="ts">
import { Image as AtImage } from 'atelier-ui-vue/image';
</script>

<template>
  <AtImage
    src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%2296%22%3E%3Crect%20width%3D%22160%22%20height%3D%2296%22%20fill%3D%22%23eeeaff%22%2F%3E%3Ccircle%20cx%3D%2259%22%20cy%3D%2243%22%20r%3D%2226%22%20fill%3D%22%23685cf6%22%2F%3E%3Cpath%20d%3D%22M67%2076l27-53%2035%2053z%22%20fill%3D%22%232f9472%22%2F%3E%3C%2Fsvg%3E"
    alt="Atelier shapes"
    :width="160"
    :height="96"
  >
    <template #mask><strong>View larger image</strong></template>
  </AtImage>
</template>
```
