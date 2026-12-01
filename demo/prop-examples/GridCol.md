# GridCol

## span

```vue
<script setup lang="ts">
import { GridCol, Grid } from 'atelier-ui-vue/grid';
</script>

<template>
  <Grid :columns="4">
    <GridCol :span="{ xs: 1, sm: 2, lg: 3 }">Aurora</GridCol>
    <GridCol :span="1">Orion</GridCol>
  </Grid>
</template>
```

## #default

```vue
<script setup lang="ts">
import { GridCol, Grid } from 'atelier-ui-vue/grid';
</script>

<template>
  <Grid :columns="4">
    <GridCol><strong>Aurora Studio</strong></GridCol>
    <GridCol>Orion</GridCol>
  </Grid>
</template>
```

## class

```vue
<script setup lang="ts">
import { GridCol, Grid } from 'atelier-ui-vue/grid';
</script>

<template>
  <Grid :columns="4">
    <GridCol class="studio-accent">Aurora</GridCol>
    <GridCol>Orion</GridCol>
  </Grid>
</template>

<style>
.studio-accent {
  outline: 2px dashed rebeccapurple;
  outline-offset: 2px;
}
</style>
```
