# Text

## type

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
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
  <Text :type="choices[choice]">Aurora Studio</Text>
</template>
```

## strong

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">strong</Checkbox>
  <Text :strong="enabled">Aurora Studio</Text>
</template>
```

## italic

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">italic</Checkbox>
  <Text :italic="enabled">Aurora Studio</Text>
</template>
```

## underline

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">underline</Checkbox>
  <Text :underline="enabled">Aurora Studio</Text>
</template>
```

## delete

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">delete</Checkbox>
  <Text :delete="enabled">Aurora Studio</Text>
</template>
```

## code

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">code</Checkbox>
  <Text :code="enabled">Aurora Studio</Text>
</template>
```

## mark

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">mark</Checkbox>
  <Text :mark="enabled">Aurora Studio</Text>
</template>
```

## keyboard

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">keyboard</Checkbox>
  <Text :keyboard="enabled">Aurora Studio</Text>
</template>
```

## disabled

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
const enabled = ref(true);
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">disabled</Checkbox>
  <Text :disabled="enabled">Aurora Studio</Text>
</template>
```

## copyable

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
</script>

<template>
  <Text copyable>Aurora Studio</Text>
</template>
```

## editable

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
</script>

<template>
  <Text editable>Aurora Studio</Text>
</template>
```

## ellipsis

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
</script>

<template>
  <div :style="{ maxWidth: 120 }">
    <Text :ellipsis="{ rows: 1, expandable: true }">
      Aurora Studio · Design systems and component documentation
    </Text>
  </div>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
</script>

<template>
  <Text><strong>Aurora Studio</strong></Text>
</template>
```

## class

```vue
<script setup lang="ts">
import { Typography } from 'atelier-ui-vue/typography';
const { Text } = Typography;
</script>

<template>
  <Text class="studio-accent">Aurora Studio</Text>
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
const { Text } = Typography;
</script>

<template>
  <Text :style="{ color: 'rebeccapurple' }">Aurora Studio</Text>
</template>
```
