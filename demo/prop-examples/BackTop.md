# BackTop

## visibilityHeight

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { BackTop } from 'atelier-ui-vue/float-button';
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>Aurora ↓</p>
    <div :style="{ paddingTop: 160 }">
      <BackTop inline :visibilityHeight="48" :target="() => scrollBox ?? viewport" />
    </div>
  </div>
</template>
```

## target

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { BackTop } from 'atelier-ui-vue/float-button';
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>Aurora ↓</p>
    <div :style="{ paddingTop: 160 }">
      <BackTop inline :visibilityHeight="0" :target="() => scrollBox ?? viewport" />
    </div>
  </div>
</template>
```

## duration

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { BackTop } from 'atelier-ui-vue/float-button';
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>Aurora ↓</p>
    <div :style="{ paddingTop: 160 }">
      <BackTop inline :visibilityHeight="0" :target="() => scrollBox ?? viewport" :duration="900" />
    </div>
  </div>
</template>
```

## onClick

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { BackTop } from 'atelier-ui-vue/float-button';
const result = ref('');
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>Aurora ↓</p>
    <div :style="{ paddingTop: 160 }">
      <BackTop
        inline
        :visibilityHeight="0"
        :target="() => scrollBox ?? viewport"
        @click="() => (result = 'onClick')"
      />
    </div>
  </div>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## icon

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { BackTop } from 'atelier-ui-vue/float-button';
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>Aurora ↓</p>
    <div :style="{ paddingTop: 160 }">
      <BackTop inline :visibilityHeight="0" :target="() => scrollBox ?? viewport" icon="✦" />
    </div>
  </div>
</template>
```

## type

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { BackTop } from 'atelier-ui-vue/float-button';
const scrollBox = ref<HTMLDivElement | null>(null);
const choices = ['primary', 'default'] as const;
const choice = ref(0);
const viewport = window;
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
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>Aurora ↓</p>
    <div :style="{ paddingTop: 160 }">
      <BackTop
        inline
        :visibilityHeight="0"
        :target="() => scrollBox ?? viewport"
        :type="choices[choice]"
      />
    </div>
  </div>
</template>
```

## description

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { BackTop } from 'atelier-ui-vue/float-button';
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>Aurora ↓</p>
    <div :style="{ paddingTop: 160 }">
      <BackTop
        inline
        :visibilityHeight="0"
        :target="() => scrollBox ?? viewport"
        description="Aurora Studio"
      />
    </div>
  </div>
</template>
```

## shape

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { BackTop } from 'atelier-ui-vue/float-button';
const scrollBox = ref<HTMLDivElement | null>(null);
const choices = ['square', 'circle'] as const;
const choice = ref(0);
const viewport = window;
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="shape"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>Aurora ↓</p>
    <div :style="{ paddingTop: 160 }">
      <BackTop
        inline
        :visibilityHeight="0"
        :target="() => scrollBox ?? viewport"
        :shape="choices[choice]"
      />
    </div>
  </div>
</template>
```

## htmlType

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Input } from 'atelier-ui-vue/input';
import { BackTop } from 'atelier-ui-vue/float-button';
const studio = ref('Aurora');
const scrollBox = ref<HTMLDivElement | null>(null);
const choices = ['reset', 'submit', 'button'] as const;
const choice = ref(0);
const viewport = window;
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="htmlType"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <form @reset="() => (studio = 'Aurora')" @submit="(event) => event.preventDefault()">
    <Input label="Studio" :modelValue="studio" @change="(event) => (studio = event)" />
    <BackTop
      inline
      :visibilityHeight="0"
      :target="() => scrollBox ?? viewport"
      description="Reset"
      :htmlType="choices[choice]"
    />
  </form>
</template>
```

## tooltip

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { BackTop } from 'atelier-ui-vue/float-button';
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>Aurora ↓</p>
    <div :style="{ paddingTop: 160 }">
      <BackTop
        inline
        :visibilityHeight="0"
        :target="() => scrollBox ?? viewport"
        tooltip="Studio settings"
      />
    </div>
  </div>
</template>
```

## badge

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { BackTop } from 'atelier-ui-vue/float-button';
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>Aurora ↓</p>
    <div :style="{ paddingTop: 160 }">
      <BackTop
        inline
        :visibilityHeight="0"
        :target="() => scrollBox ?? viewport"
        :badge="{ count: 3 }"
      />
    </div>
  </div>
</template>
```

## inline

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { BackTop } from 'atelier-ui-vue/float-button';
const scrollBox = ref<HTMLDivElement | null>(null);
const enabled = ref(true);
const viewport = window;
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">inline</Checkbox>
  <div ref="scrollBox" :style="{ height: 140, overflow: 'auto' }">
    <p>Aurora ↓</p>
    <div :style="{ paddingTop: 160 }">
      <BackTop :inline="enabled" :visibilityHeight="0" :target="() => scrollBox ?? viewport" />
    </div>
  </div>
</template>
```

## #description

```vue
<script setup lang="ts">
import { BackTop as AtBackTop } from 'atelier-ui-vue/float-button';
</script>

<template>
  <AtBackTop :visibilityHeight="0">
    <template #description><strong>Notes and drawings</strong></template>
  </AtBackTop>
</template>
```

## #icon

```vue
<script setup lang="ts">
import { BackTop as AtBackTop } from 'atelier-ui-vue/float-button';
</script>

<template>
  <AtBackTop :visibilityHeight="0">
    <template #icon><strong>✦</strong></template>
  </AtBackTop>
</template>
```
