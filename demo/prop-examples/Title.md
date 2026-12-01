# Title

## level

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
const choices = [3, 1, 2, 4, 5] as const;
const choice = ref(0);
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="level"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <Title :level="choices[choice]">Aurora Studio</Title>
</template>
```

## type

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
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
  <Title :type="choices[choice]">Aurora Studio</Title>
</template>
```

## strong

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">strong</Checkbox>
  <Title :strong="enabled">Aurora Studio</Title>
</template>
```

## italic

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">italic</Checkbox>
  <Title :italic="enabled">Aurora Studio</Title>
</template>
```

## underline

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">underline</Checkbox>
  <Title :underline="enabled">Aurora Studio</Title>
</template>
```

## delete

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">delete</Checkbox>
  <Title :delete="enabled">Aurora Studio</Title>
</template>
```

## code

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">code</Checkbox>
  <Title :code="enabled">Aurora Studio</Title>
</template>
```

## mark

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">mark</Checkbox>
  <Title :mark="enabled">Aurora Studio</Title>
</template>
```

## keyboard

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">keyboard</Checkbox>
  <Title :keyboard="enabled">Aurora Studio</Title>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <Title :disabled="enabled">Aurora Studio</Title>
</template>
```

## copyable

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
</script>

<template>
  <Title copyable>Aurora Studio</Title>
</template>
```

## editable

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
</script>

<template>
  <Title editable>Aurora Studio</Title>
</template>
```

## ellipsis

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
</script>

<template>
  <div :style="{ maxWidth: 120 }">
    <Title :ellipsis="{ rows: 1, expandable: true }">
      Aurora Studio · Design systems and component documentation
    </Title>
  </div>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
</script>

<template>
  <Title><strong>Aurora Studio</strong></Title>
</template>
```

## class

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Title } = Typography;
</script>

<template>
  <Title class="studio-accent">Aurora Studio</Title>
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
const { Title } = Typography;
</script>

<template>
  <Title :style="{ color: 'rebeccapurple' }">Aurora Studio</Title>
</template>
```
