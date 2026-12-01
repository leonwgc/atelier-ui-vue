# Link

## type

```vue
<script setup lang="ts">
import { computed, ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
const choices = ['success', 'secondary', 'danger', 'warning'] as const;
const choice = ref(0);
const tone = computed(() => choices[choice.value]);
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
  <AtLink href="https://example.com/" :type="tone">Aurora Studio</AtLink>
</template>
```

## strong

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">strong</Checkbox>
  <AtLink href="https://example.com/" :strong="enabled">Aurora Studio</AtLink>
</template>
```

## italic

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">italic</Checkbox>
  <AtLink href="https://example.com/" :italic="enabled">Aurora Studio</AtLink>
</template>
```

## underline

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">underline</Checkbox>
  <AtLink href="https://example.com/" :underline="enabled">Aurora Studio</AtLink>
</template>
```

## delete

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">delete</Checkbox>
  <AtLink href="https://example.com/" :delete="enabled">Aurora Studio</AtLink>
</template>
```

## code

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">code</Checkbox>
  <AtLink href="https://example.com/" :code="enabled">Aurora Studio</AtLink>
</template>
```

## mark

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">mark</Checkbox>
  <AtLink href="https://example.com/" :mark="enabled">Aurora Studio</AtLink>
</template>
```

## keyboard

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">keyboard</Checkbox>
  <AtLink href="https://example.com/" :keyboard="enabled">Aurora Studio</AtLink>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <AtLink href="https://example.com/" :disabled="enabled">Aurora Studio</AtLink>
</template>
```

## copyable

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
</script>

<template>
  <AtLink href="https://example.com/" copyable>Aurora Studio</AtLink>
</template>
```

## editable

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
</script>

<template>
  <AtLink href="https://example.com/" editable>Aurora Studio</AtLink>
</template>
```

## ellipsis

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
</script>

<template>
  <div :style="{ maxWidth: 120 }">
    <AtLink href="https://example.com/" :ellipsis="{ rows: 1, expandable: true }">
      Aurora Studio · Design systems and component documentation
    </AtLink>
  </div>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
</script>

<template>
  <AtLink href="https://example.com/"><strong>Aurora Studio</strong></AtLink>
</template>
```

## class

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
</script>

<template>
  <AtLink href="https://example.com/" class="studio-accent">Aurora Studio</AtLink>
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```

## style

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
</script>

<template>
  <AtLink href="https://example.com/" :style="{ color: 'rebeccapurple' }">Aurora Studio</AtLink>
</template>
```

## href

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
</script>

<template>
  <AtLink href="https://example.com/">Aurora Studio</AtLink>
</template>
```

## target

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
</script>

<template>
  <AtLink href="https://example.com/" target="_blank">Aurora Studio</AtLink>
</template>
```

## rel

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Link: AtLink } = Typography;
</script>

<template>
  <AtLink href="https://example.com/" target="_blank" rel="noreferrer">Open project without a referrer</AtLink>
</template>
```
