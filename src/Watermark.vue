<script lang="ts">
export interface WatermarkFont {
  color?: string;
  fontSize?: number;
  fontWeight?: 'normal' | 'light' | 'bold' | number;
  fontFamily?: string;
  fontStyle?: 'normal' | 'italic';
  textAlign?: CanvasTextAlign;
}

export interface WatermarkProps {
  /** One or more lines of text. */
  content?: string | string[];
  image?: string;
  width?: number;
  height?: number;
  rotate?: number;
  zIndex?: number;
  /** Horizontal and vertical spacing between tiles. */
  gap?: [number, number];
  /** Offset of the first tile from the top-left corner. */
  offset?: [number, number];
  font?: WatermarkFont;
  /** Make the watermark cover the whole page instead of its children. */
  fullscreen?: boolean;
}
</script>

<script setup lang="ts">
import './styles/theme.css';
import './styles/watermark.css';
import { computed, onMounted, ref, watchEffect, onBeforeUnmount } from 'vue';
const props = withDefaults(defineProps<WatermarkProps>(), {
  rotate: -22,
  zIndex: 9,
  gap: () => [100, 100],
  font: () => ({}),
});
const DEFAULT_FONT: Required<WatermarkFont> = {
  color: 'rgba(0, 0, 0, 0.12)',
  fontSize: 16,
  fontWeight: 'normal',
  fontFamily: 'sans-serif',
  fontStyle: 'normal',
  textAlign: 'center',
};

function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const image = new window.Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

async function renderTile({
  content,
  image,
  width,
  height,
  rotate,
  gap,
  font,
}: Required<Pick<WatermarkProps, 'rotate' | 'gap' | 'font'>> &
  Pick<WatermarkProps, 'content' | 'image' | 'width' | 'height'>) {
  const ratio = window.devicePixelRatio || 1;
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return null;
  const merged = { ...DEFAULT_FONT, ...font };
  const lines = Array.isArray(content) ? content : content ? [content] : [];
  const picture = image ? await loadImage(image) : null;

  // Measure the raw mark before rotation.
  context.font = `${merged.fontStyle} normal ${merged.fontWeight} ${merged.fontSize}px/${merged.fontSize * 1.5}px ${merged.fontFamily}`;
  const lineHeight = merged.fontSize * 1.5;
  let markWidth = width ?? 0;
  let markHeight = height ?? 0;
  if (picture) {
    markWidth = width ?? picture.width;
    markHeight = height ?? (width ? (picture.height / picture.width) * width : picture.height);
  } else {
    if (!width) markWidth = Math.max(...lines.map((line) => context.measureText(line).width), 0);
    if (!height) markHeight = lineHeight * lines.length;
  }
  const radians = (rotate * Math.PI) / 180;
  const rotatedWidth = Math.abs(markWidth * Math.cos(radians)) + Math.abs(markHeight * Math.sin(radians));
  const rotatedHeight = Math.abs(markWidth * Math.sin(radians)) + Math.abs(markHeight * Math.cos(radians));
  const tileWidth = Math.ceil(rotatedWidth + gap[0]);
  const tileHeight = Math.ceil(rotatedHeight + gap[1]);
  canvas.width = tileWidth * ratio;
  canvas.height = tileHeight * ratio;
  context.scale(ratio, ratio);
  context.translate(tileWidth / 2, tileHeight / 2);
  context.rotate(radians);
  if (picture) {
    context.drawImage(picture, -markWidth / 2, -markHeight / 2, markWidth, markHeight);
  } else {
    context.font = `${merged.fontStyle} normal ${merged.fontWeight} ${merged.fontSize}px/${lineHeight}px ${merged.fontFamily}`;
    context.fillStyle = merged.color;
    context.textAlign = merged.textAlign;
    context.textBaseline = 'middle';
    const startY = -((lines.length - 1) * lineHeight) / 2;
    lines.forEach((line, index) =>
      context.fillText(
        line,
        merged.textAlign === 'left' ? -markWidth / 2 : merged.textAlign === 'right' ? markWidth / 2 : 0,
        startY + index * lineHeight,
      ),
    );
  }
  return { url: canvas.toDataURL(), tileWidth, tileHeight };
}

const root = ref<HTMLDivElement>();
const mark = ref<HTMLDivElement>();
const tile = ref<Awaited<ReturnType<typeof renderTile>>>(null);
const style = computed(() => {
  const shape = tile.value;
  if (!shape) return { zIndex: props.zIndex };
  const [x, y] = props.offset ?? props.gap.map((n) => n / 2);
  return {
    zIndex: props.zIndex,
    backgroundImage: 'url(' + shape.url + ')',
    backgroundSize: shape.tileWidth + 'px ' + shape.tileHeight + 'px',
    backgroundPosition: x - shape.tileWidth / 2 + 'px ' + (y - shape.tileHeight / 2) + 'px',
  };
});
let observer: MutationObserver | undefined;
onMounted(() => {
  watchEffect((cleanup) => {
    let active = true;
    cleanup(() => {
      active = false;
    });
    void renderTile({
      content: props.content,
      image: props.image,
      width: props.width,
      height: props.height,
      rotate: props.rotate,
      gap: [...props.gap],
      font: { ...props.font },
    }).then((result) => {
      if (active) tile.value = result;
    });
  });
  const container = root.value,
    watermark = mark.value;
  if (!container || !watermark || typeof MutationObserver === 'undefined') return;
  const config = {
    childList: true,
    attributes: true,
    subtree: true,
    attributeFilter: ['hidden', 'style', 'class'],
  };
  observer = new MutationObserver((records) => {
    if (!records.some((r) => r.target === watermark || Array.from(r.removedNodes).includes(watermark)))
      return;
    observer?.disconnect();
    watermark.className = 'at-watermark__mark';
    watermark.hidden = false;
    Object.assign(watermark.style, style.value, {
      position: 'absolute',
      inset: '0',
      display: 'block',
      opacity: '1',
      visibility: 'visible',
      pointerEvents: 'none',
      backgroundRepeat: 'repeat',
    });
    if (!container.contains(watermark)) container.appendChild(watermark);
    observer?.observe(container, config);
  });
  observer.observe(container, config);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <div ref="root" class="at-watermark" :class="{ 'at-watermark--fullscreen': fullscreen }">
    <slot />
    <div ref="mark" class="at-watermark__mark" :style="style" aria-hidden="true" />
  </div>
</template>
