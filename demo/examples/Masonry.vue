<script setup lang="ts">
import { Masonry as AtMasonry } from 'atelier-ui-vue/masonry';
import { useConfig } from 'atelier-ui-vue/config-provider';
import mountain from '../assets/masonry/mountain.webp';
import forest from '../assets/masonry/forest.webp';
import lake from '../assets/masonry/lake.webp';
import valley from '../assets/masonry/valley.webp';

const config = useConfig();
const photos = [
  { src: mountain, height: 760, zh: '从林间俯瞰山谷', en: 'A mountain valley seen from a forested slope' },
  { src: forest, height: 400, zh: '岩壁下的针叶林', en: 'Evergreens beneath a granite cliff' },
  { src: lake, height: 560, zh: '碧绿湖面上的小船', en: 'Rowboats on a turquoise lake' },
  { src: valley, height: 430, zh: '山间湖畔的木屋', en: 'A wooden cabin beside a mountain lake' },
];
</script>

<template>
  <AtMasonry :items="photos" :columns="{ 0: 2, 640: 3 }" :gap="12" :item-key="(photo) => photo.src">
    <template #item="{ item }">
      <img
        class="masonry-photo"
        :src="item.src"
        :alt="config.locale === 'en-US' ? item.en : item.zh"
        width="640"
        :height="item.height"
      />
    </template>
  </AtMasonry>
</template>

<style scoped>
.masonry-photo {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--at-radius-md);
}
</style>
