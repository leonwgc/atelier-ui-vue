<script lang="ts">
import type { QRErrorLevel } from './internal/qr';
export type { QRErrorLevel } from './internal/qr';
export type QRCodeStatus = 'active' | 'expired' | 'loading' | 'scanned';
export interface QRCodeProps {
  value: string;
  size?: number;
  type?: 'svg' | 'canvas';
  errorLevel?: QRErrorLevel;
  color?: string;
  bgColor?: string;
  icon?: string;
  iconSize?: number;
  bordered?: boolean;
  margin?: number;
  status?: QRCodeStatus;
  onRefresh?: () => void;
  title?: string;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/qrcode.css';
import { computed, ref, watchEffect } from 'vue';
import { encodeQR, type QRMatrix } from './internal/qr';
import { useLocale } from './locale';
const props = withDefaults(defineProps<QRCodeProps>(), {
  size: 160,
  type: 'svg',
  color: '#222438',
  bgColor: '#ffffff',
  bordered: true,
  margin: 2,
  status: 'active',
});
const locale = useLocale();
function toPath(matrix: QRMatrix, margin: number) {
  const parts: string[] = [];
  matrix.modules.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (!row[x]) {
        x++;
        continue;
      }
      let run = 0;
      while (row[x + run]) run++;
      parts.push(`M${x + margin} ${y + margin}h${run}v1h-${run}z`);
      x += run;
    }
  });
  return parts.join('');
}

const matrix = computed(() => {
  try {
    return encodeQR(props.value, props.errorLevel ?? (props.icon ? 'H' : 'M'));
  } catch {
    return null;
  }
});
const total = computed(() => (matrix.value?.size ?? 0) + props.margin * 2);
const imageSize = computed(() => props.iconSize ?? Math.round(props.size * 0.22));
const scale = computed(() => total.value / props.size);
const plate = computed(() => (imageSize.value + 8) * scale.value);
const iconUnits = computed(() => imageSize.value * scale.value);
const canvas = ref<HTMLCanvasElement>();
watchEffect((cleanup) => {
  if (!canvas.value || props.type !== 'canvas' || !matrix.value) return;
  const ratio = window.devicePixelRatio || 1;
  const element = canvas.value;
  element.width = element.height = props.size * ratio;
  const ctx = element.getContext('2d');
  if (!ctx) return;
  const unit = (props.size * ratio) / total.value;
  ctx.fillStyle = props.bgColor;
  ctx.fillRect(0, 0, element.width, element.height);
  ctx.fillStyle = props.color;
  matrix.value.modules.forEach((row, y) =>
    row.forEach((dark, x) => {
      if (dark)
        ctx.fillRect(
          Math.floor((x + props.margin) * unit),
          Math.floor((y + props.margin) * unit),
          Math.ceil(unit),
          Math.ceil(unit),
        );
    }),
  );
  if (props.icon) {
    const img = new window.Image();
    const size = imageSize.value * ratio,
      offset = (element.width - size) / 2,
      bg = props.bgColor;
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      ctx.fillStyle = bg;
      ctx.fillRect(offset - 4 * ratio, offset - 4 * ratio, size + 8 * ratio, size + 8 * ratio);
      ctx.drawImage(img, offset, offset, size, size);
    };
    cleanup(() => {
      img.onload = null;
    });
    img.src = props.icon;
  }
});
</script>

<template>
  <div
    class="at-qrcode"
    :class="{ 'at-qrcode--bordered': bordered, 'at-qrcode--masked': status !== 'active' }"
    :style="{ width: size + 'px', height: size + 'px', backgroundColor: bgColor }"
    role="img"
    :aria-label="(title ?? locale.t('qrcode.label')) + '：' + value"
  >
    <div v-if="!matrix" class="at-qrcode__error">{{ locale.t('qrcode.error') }}</div>
    <svg
      v-else-if="type === 'svg'"
      class="at-qrcode__svg"
      :viewBox="'0 0 ' + total + ' ' + total"
      :width="size"
      :height="size"
      shape-rendering="crispEdges"
      aria-hidden="true"
    >
      <rect :width="total" :height="total" :fill="bgColor" />
      <path :d="toPath(matrix, margin)" :fill="color" />
      <template v-if="icon">
        <rect
          :x="(total - plate) / 2"
          :y="(total - plate) / 2"
          :width="plate"
          :height="plate"
          :rx="scale * 3"
          :fill="bgColor"
        />
        <image
          :href="icon"
          :x="(total - iconUnits) / 2"
          :y="(total - iconUnits) / 2"
          :width="iconUnits"
          :height="iconUnits"
          preserveAspectRatio="xMidYMid slice"
        />
      </template>
    </svg>
    <canvas
      v-else
      ref="canvas"
      class="at-qrcode__canvas"
      :style="{ width: size + 'px', height: size + 'px' }"
      aria-hidden="true"
    />
    <slot v-if="status !== 'active'" name="status" :status="status" :on-refresh="onRefresh">
      <div class="at-qrcode__status" role="status">
        <span v-if="status === 'loading'" class="at-qrcode__spinner" aria-hidden="true" />
        <span v-if="status === 'scanned'" class="at-qrcode__check" aria-hidden="true">✓</span>
        <span>{{
          locale.t(
            status === 'loading'
              ? 'qrcode.loading'
              : status === 'expired'
                ? 'qrcode.expired'
                : 'qrcode.scanned',
          )
        }}</span>
        <button
          v-if="status === 'expired' && onRefresh"
          type="button"
          class="at-qrcode__refresh"
          @click="onRefresh"
        >
          {{ locale.t('qrcode.refresh') }}
        </button>
      </div>
    </slot>
  </div>
</template>
