# Anchor

## items

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Anchor } from 'atelier-ui-vue/anchor';
const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 150, overflow: 'auto' }">
    <Anchor :items="items.slice(0, 1)" :getContainer="() => scrollBox ?? viewport" />
    <section id="prop-aurora" :style="{ height: 160 }">Aurora</section>
    <section id="prop-orion" :style="{ height: 160 }">Orion</section>
  </div>
</template>
```

## offsetTop

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Anchor } from 'atelier-ui-vue/anchor';
const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 150, overflow: 'auto' }">
    <Anchor :items="items" :getContainer="() => scrollBox ?? viewport" :offsetTop="32" />
    <section id="prop-aurora" :style="{ height: 160 }">Aurora</section>
    <section id="prop-orion" :style="{ height: 160 }">Orion</section>
  </div>
</template>
```

## bounds

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Anchor } from 'atelier-ui-vue/anchor';
const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 150, overflow: 'auto' }">
    <Anchor :items="items" :getContainer="() => scrollBox ?? viewport" :bounds="16" />
    <section id="prop-aurora" :style="{ height: 160 }">Aurora</section>
    <section id="prop-orion" :style="{ height: 160 }">Orion</section>
  </div>
</template>
```

## targetOffset

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Anchor } from 'atelier-ui-vue/anchor';
const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 150, overflow: 'auto' }">
    <Anchor :items="items" :getContainer="() => scrollBox ?? viewport" :targetOffset="32" />
    <section id="prop-aurora" :style="{ height: 160 }">Aurora</section>
    <section id="prop-orion" :style="{ height: 160 }">Orion</section>
  </div>
</template>
```

## direction

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Select } from 'atelier-ui-vue/select';
import { Anchor } from 'atelier-ui-vue/anchor';
const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];
const scrollBox = ref<HTMLDivElement | null>(null);
const choices = ['horizontal', 'vertical'] as const;
const choice = ref(0);
const viewport = window;
</script>

<template>
  <Select
    class="prop-demo__choice"
    label="direction"
    size="sm"
    :options="choices.map((item, index) => ({ label: String(item), value: String(index) }))"
    :modelValue="String(choice)"
    @change="(value) => (choice = Number(value))"
  />
  <div ref="scrollBox" :style="{ height: 150, overflow: 'auto' }">
    <Anchor :items="items" :getContainer="() => scrollBox ?? viewport" :direction="choices[choice]" />
    <section id="prop-aurora" :style="{ height: 160 }">Aurora</section>
    <section id="prop-orion" :style="{ height: 160 }">Orion</section>
  </div>
</template>
```

## affix

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Anchor } from 'atelier-ui-vue/anchor';
const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];
const scrollBox = ref<HTMLDivElement | null>(null);
const enabled = ref(false);
const viewport = window;
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">affix</Checkbox>
  <div ref="scrollBox" :style="{ height: 150, overflow: 'auto' }">
    <Anchor :items="items" :getContainer="() => scrollBox ?? viewport" :affix="enabled" />
    <section id="prop-aurora" :style="{ height: 160 }">Aurora</section>
    <section id="prop-orion" :style="{ height: 160 }">Orion</section>
  </div>
</template>
```

## getContainer

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Anchor } from 'atelier-ui-vue/anchor';
const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 150, overflow: 'auto' }">
    <Anchor :items="items" :getContainer="() => scrollBox ?? viewport" />
    <section id="prop-aurora" :style="{ height: 160 }">Aurora</section>
    <section id="prop-orion" :style="{ height: 160 }">Orion</section>
  </div>
</template>
```

## replace

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { Anchor } from 'atelier-ui-vue/anchor';
const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];
const scrollBox = ref<HTMLDivElement | null>(null);
const enabled = ref(true);
const viewport = window;
</script>

<template>
  <Checkbox :checked="enabled" @change="(event) => (enabled = event)">replace</Checkbox>
  <div ref="scrollBox" :style="{ height: 150, overflow: 'auto' }">
    <Anchor :items="items" :getContainer="() => scrollBox ?? viewport" :replace="enabled" />
    <section id="prop-aurora" :style="{ height: 160 }">Aurora</section>
    <section id="prop-orion" :style="{ height: 160 }">Orion</section>
  </div>
</template>
```

## onChange

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Anchor } from 'atelier-ui-vue/anchor';
const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];
const result = ref('');
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 150, overflow: 'auto' }">
    <Anchor
      :items="items"
      :getContainer="() => scrollBox ?? viewport"
      @change="(value) => (result = JSON.stringify(value))"
    />
    <section id="prop-aurora" :style="{ height: 160 }">Aurora</section>
    <section id="prop-orion" :style="{ height: 160 }">Orion</section>
  </div>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## onClick

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Anchor } from 'atelier-ui-vue/anchor';
const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];
const result = ref('');
const scrollBox = ref<HTMLDivElement | null>(null);
const viewport = window;
</script>

<template>
  <div ref="scrollBox" :style="{ height: 150, overflow: 'auto' }">
    <Anchor
      :items="items"
      :getContainer="() => scrollBox ?? viewport"
      @click="(_event, item) => (result = item.href)"
    />
    <section id="prop-aurora" :style="{ height: 160 }">Aurora</section>
    <section id="prop-orion" :style="{ height: 160 }">Orion</section>
  </div>
  <output aria-live="polite">{{ result || '—' }}</output>
</template>
```

## #title

```vue
<script setup lang="ts">
import { Anchor as AtAnchor } from 'atelier-ui-vue/anchor';
</script>

<template>
  <AtAnchor
    :items="[
      { href: '#draft', title: 'Draft' },
      { href: '#review', title: 'Review' },
    ]"
    :affix="false"
  >
    <template #title="{ item }">
      <strong>§ {{ item.title }}</strong>
    </template>
  </AtAnchor>
</template>
```
