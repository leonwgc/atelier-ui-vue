# QRCode

## value

```vue
<script setup lang="ts">
import { QRCode } from 'atelier-ui-vue/qrcode';
</script>

<template>
  <QRCode value="https://example.com/studio" />
</template>
```

## size

```vue
<script setup lang="ts">
import { QRCode } from 'atelier-ui-vue/qrcode';
</script>

<template>
  <QRCode value="Aurora Studio" :size="208" />
</template>
```

## type

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { QRCode } from 'atelier-ui-vue/qrcode';
const choices = ['canvas', 'svg'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="type"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <QRCode value="Aurora Studio" :type="choices[choice]" />
</template>
```

## errorLevel

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { QRCode } from 'atelier-ui-vue/qrcode';
const choices = ['H', 'L', 'M', 'Q'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="errorLevel"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <QRCode value="Aurora Studio" :errorLevel="choices[choice]" />
</template>
```

## color

```vue
<script setup lang="ts">
import { QRCode } from 'atelier-ui-vue/qrcode';
</script>

<template>
  <QRCode value="Aurora Studio" color="#27816a" />
</template>
```

## bgColor

```vue
<script setup lang="ts">
import { QRCode } from 'atelier-ui-vue/qrcode';
</script>

<template>
  <QRCode value="Aurora Studio" bgColor="#f0efff" />
</template>
```

## icon

```vue
<script setup lang="ts">
import { QRCode } from 'atelier-ui-vue/qrcode';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <QRCode value="Aurora Studio" :icon="swatch" />
</template>
```

## iconSize

```vue
<script setup lang="ts">
import { QRCode } from 'atelier-ui-vue/qrcode';
const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );
</script>

<template>
  <QRCode value="Aurora Studio" :icon="swatch" :iconSize="28" />
</template>
```

## bordered

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { QRCode } from 'atelier-ui-vue/qrcode';
const enabled = ref(false);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">bordered</Checkbox>
  <QRCode value="Aurora Studio" :bordered="enabled" />
</template>
```

## margin

```vue
<script setup lang="ts">
import { QRCode } from 'atelier-ui-vue/qrcode';
</script>

<template>
  <QRCode value="Aurora Studio" :margin="4" />
</template>
```

## status

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { QRCode } from 'atelier-ui-vue/qrcode';
const choices = ['expired', 'loading', 'active', 'scanned'] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="status"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <QRCode value="Aurora Studio" :status="choices[choice]" />
</template>
```

## onRefresh

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { QRCode } from 'atelier-ui-vue/qrcode';
const result = ref('');
</script>

<template>
  <QRCode value="Aurora Studio" status="expired" @refresh="() => (result = 'onRefresh')" />
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## title

```vue
<script setup lang="ts">
import { QRCode } from 'atelier-ui-vue/qrcode';
</script>

<template>
  <QRCode value="Aurora Studio" title="Project settings" />
</template>
```

## #status

```vue
<script setup lang="ts">
import { QRCode as AtQRCode } from 'atelier-ui-vue/qrcode';
import { Button as DemoButton } from 'atelier-ui-vue/button';
import { ref } from 'vue';
const refreshes = ref(0);
</script>

<template>
  <AtQRCode value="https://example.com/atelier" :size="128" status="expired" @refresh="refreshes++">
    <template #status="{ status, onRefresh }">
      <DemoButton @click="onRefresh">{{ status }} · Refresh</DemoButton>
    </template>
  </AtQRCode>
  <output>Refreshed {{ refreshes }} times</output>
</template>
```
