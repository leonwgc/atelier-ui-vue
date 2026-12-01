# Grid

## columns

```vue
<script setup lang="ts">
import { Grid, GridCol } from 'atelier-ui-vue/grid';
</script>

<template>
  <Grid :columns="{ xs: 1, sm: 2, md: 4 }">
    <GridCol :span="{ xs: 1, md: 2 }">Aurora</GridCol>
    <GridCol :span="1">Orion</GridCol>
  </Grid>
</template>
```

## gap

```vue
<script setup lang="ts">
import { Grid, GridCol } from 'atelier-ui-vue/grid';
</script>

<template>
  <Grid :columns="3" :gap="24">
    <GridCol :span="2">Aurora</GridCol>
    <GridCol>Orion</GridCol>
  </Grid>
</template>
```

## #default

```vue
<script setup lang="ts">
import { Grid } from 'atelier-ui-vue/grid';
</script>

<template>
  <Grid :columns="3"><strong>Aurora Studio</strong></Grid>
</template>
```

## class

```vue
<script setup lang="ts">
import { Grid, GridCol } from 'atelier-ui-vue/grid';
</script>

<template>
  <Grid :columns="3" class="studio-accent">
    <GridCol :span="2">Aurora</GridCol>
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
