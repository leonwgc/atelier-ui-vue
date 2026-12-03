<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Carousel as AtCarousel } from 'atelier-ui-vue/carousel';
import { Checkbox } from 'atelier-ui-vue/checkbox';
import { useConfig } from 'atelier-ui-vue/config-provider';
import lake from '../assets/masonry/lake.webp';
import forest from '../assets/masonry/forest.webp';

const config = useConfig();
const photos = [
  { src: lake, zh: '湖上泛舟', en: 'Rowboats on the lake' },
  { src: forest, zh: '岩壁下的松林', en: 'Pines beneath the cliffs' },
];
const current = ref(0);
const autoplay = ref(false);
onMounted(() => {
  autoplay.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
});
</script>

<template>
  <AtCarousel
    v-model:current="current"
    class="photo-carousel"
    :aspect-ratio="16 / 9"
    :autoplay="autoplay"
    arrows
  >
    <div v-for="photo in photos" :key="photo.src">
      <img :src="photo.src" :alt="config.locale === 'en-US' ? photo.en : photo.zh" draggable="false" />
    </div>
  </AtCarousel>
  <div class="photo-caption">
    <span>
      {{ current + 1 }} / {{ photos.length }} ·
      {{ config.locale === 'en-US' ? photos[current].en : photos[current].zh }}
    </span>
    <Checkbox v-model="autoplay">{{ config.locale === 'en-US' ? 'Autoplay' : '自动播放' }}</Checkbox>
  </div>
</template>

<style scoped>
.photo-carousel :deep(.at-carousel__arrow) {
  opacity: 1;
}
.photo-caption {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--at-space-3);
  margin-top: var(--at-space-3);
}
</style>
