# Paragraph

## type

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
const choices = ['success', 'secondary', 'danger', 'warning'] as const;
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
  <Paragraph :type="choices[choice]">Aurora Studio</Paragraph>
</template>
```

## strong

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">strong</Checkbox>
  <Paragraph :strong="enabled">Aurora Studio</Paragraph>
</template>
```

## italic

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">italic</Checkbox>
  <Paragraph :italic="enabled">Aurora Studio</Paragraph>
</template>
```

## underline

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">underline</Checkbox>
  <Paragraph :underline="enabled">Aurora Studio</Paragraph>
</template>
```

## delete

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">delete</Checkbox>
  <Paragraph :delete="enabled">Aurora Studio</Paragraph>
</template>
```

## code

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">code</Checkbox>
  <Paragraph :code="enabled">Aurora Studio</Paragraph>
</template>
```

## mark

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">mark</Checkbox>
  <Paragraph :mark="enabled">Aurora Studio</Paragraph>
</template>
```

## keyboard

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">keyboard</Checkbox>
  <Paragraph :keyboard="enabled">Aurora Studio</Paragraph>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <Paragraph :disabled="enabled">Aurora Studio</Paragraph>
</template>
```

## copyable

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
</script>

<template>
  <Paragraph copyable>Aurora Studio</Paragraph>
</template>
```

## editable

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
</script>

<template>
  <Paragraph editable>Aurora Studio</Paragraph>
</template>
```

## ellipsis

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
</script>

<template>
  <div :style="{ maxWidth: 120 }">
    <Paragraph :ellipsis="{ rows: 1, expandable: true }">
      Aurora Studio · Design systems and component documentation
    </Paragraph>
  </div>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
</script>

<template>
  <Paragraph><strong>Aurora Studio</strong></Paragraph>
</template>
```

## class

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Paragraph } = Typography;
</script>

<template>
  <Paragraph class="studio-accent">Aurora Studio</Paragraph>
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
const { Paragraph } = Typography;
</script>

<template>
  <Paragraph :style="{ color: 'rebeccapurple' }">Aurora Studio</Paragraph>
</template>
```
