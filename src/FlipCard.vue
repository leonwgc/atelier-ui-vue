<script setup lang="ts">
import './styles/theme.css';
import './styles/flip-card.css';
import { useLocale } from './locale';
const props = withDefaults(
  defineProps<{
    front?: string;
    back?: string;
    flipped?: boolean;
    direction?: 'horizontal' | 'vertical';
  }>(),
  { direction: 'horizontal' },
);
const { t } = useLocale();
</script>

<template>
  <div
    role="group"
    :aria-label="t('flipCard.label')"
    class="at-flip-card"
    :class="{ 'at-flip-card--flipped': flipped }"
    :style="{ '--at-flip-card-rotation': direction === 'horizontal' ? 'rotateY(180deg)' : 'rotateX(180deg)' }"
  >
    <div class="at-flip-card__inner">
      <div class="at-flip-card__face at-flip-card__face--front" :inert="flipped" :aria-hidden="flipped">
        <slot name="front">{{ front }}</slot>
      </div>
      <div class="at-flip-card__face at-flip-card__face--back" :inert="!flipped" :aria-hidden="!flipped">
        <slot name="back">{{ back }}</slot>
      </div>
    </div>
  </div>
</template>
