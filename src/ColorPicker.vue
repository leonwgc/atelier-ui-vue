<script setup lang="ts">
import './styles/theme.css';
import { ref, computed, watch, nextTick } from 'vue';
import { useLocale } from './locale';
import { useInputModel, useFieldId, nextEnabled, type PopupFieldProps } from './internal/input-state';
import InputPicker from './internal/InputPicker.vue';
import InputGlyph from './internal/InputGlyph.vue';
import { onBeforeUnmount } from 'vue';
import Input from './Input.vue';
import { clamp } from './utils';
import {
  parseColor,
  rgbToHsv,
  hsvToRgb,
  formatColor,
  toHex,
  makeColor,
  type HSVA,
  type ColorFormat,
  type ColorValue,
} from './internal/color';
import './styles/color-picker.css';
type Presets = Array<{ label: string; colors: string[] }> | string[];
const p = withDefaults(
  defineProps<
    PopupFieldProps & {
      modelValue?: string;
      defaultValue?: string;
      format?: ColorFormat;
      showAlpha?: boolean;
      showText?: boolean;
      presets?: Presets;
    }
  >(),
  { format: 'hex', showText: true, open: undefined },
);
const emit = defineEmits<{
  'update:modelValue': [value: string];
  change: [value: string, color: ColorValue];
  changeComplete: [value: string, color: ColorValue];
  'update:open': [open: boolean];
}>();
const { t } = useLocale();
const picker = ref<InstanceType<typeof InputPicker> | null>(null);
const id = useFieldId('color-picker', () => p.id);
const open = useInputModel(
  () => p.open,
  !!p.defaultOpen,
  (next) => emit('update:open', next),
);
const visible = computed(() => open.value && !p.disabled);
defineExpose({ focus: () => picker.value?.focus() });
const model = useInputModel(
  () => p.modelValue,
  p.defaultValue ?? '#685cf6',
  (v) => {
    emit('update:modelValue', v);
    const rgb = parseColor(v);
    if (rgb) emit('change', v, makeColor(rgbToHsv(rgb)));
  },
);
const display = computed(() => parseColor(model.value)),
  hsv = ref<HSVA>(rgbToHsv(display.value ?? { r: 104, g: 92, b: 246, a: 1 })),
  color = computed(() => makeColor(hsv.value));
const text = ref(display.value ? formatColor(display.value, p.format) : ''),
  last = ref(model.value);
watch(
  () => [model.value, p.format] as const,
  ([next, fmt], [old, oldFmt]) => {
    const rgb = parseColor(next);
    if (next !== last.value) {
      if (rgb) hsv.value = rgbToHsv(rgb);
      last.value = next;
    }
    if (rgb) text.value = formatColor(rgb, fmt);
    else if (!next) text.value = '';
  },
);
const name = computed(() => p.placeholder ?? t('color.placeholder'));
const presets = computed(() => {
  const groups = p.presets ?? [];
  return typeof groups[0] === 'string'
    ? [{ label: t('color.recommended'), colors: groups as string[] }]
    : (groups as Array<{ label: string; colors: string[] }>);
});
const hue = computed(() => 'hsl(' + hsv.value.h + ' 100% 50%)'),
  opaque = computed(() => toHex({ ...color.value.rgb, a: 1 }));
function complete() {
  emit('changeComplete', last.value, makeColor(hsv.value));
}
function apply(change: Partial<HSVA>) {
  const next = { ...hsv.value, ...change };
  if (!p.showAlpha) next.a = 1;
  hsv.value = next;
  const rgb = hsvToRgb(next);
  last.value = toHex(rgb);
  text.value = formatColor(rgb, p.format);
  model.value = last.value;
}
function preset(v: string) {
  const rgb = parseColor(v);
  if (rgb) {
    apply(rgbToHsv(rgb));
    complete();
  }
}
function commit() {
  const rgb = parseColor(text.value);
  if (rgb) apply(rgbToHsv(rgb));
  else text.value = model.value ? formatColor(color.value.rgb, p.format) : '';
}
let stopDrag: (() => void) | undefined;
function drag(e: PointerEvent, channel: 'sv' | 'h' | 'a') {
  if (p.disabled) return;
  e.preventDefault();
  stopDrag?.();
  const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
  const move = (ev: PointerEvent) => {
    const x = clamp((ev.clientX - box.left) / box.width, 0, 1),
      y = clamp((ev.clientY - box.top) / box.height, 0, 1);
    apply(
      channel === 'sv' ? { s: x, v: 1 - y } : channel === 'h' ? { h: x * 360 } : { a: Number(x.toFixed(2)) },
    );
  };
  const end = () => {
    stopDrag?.();
    complete();
  };
  stopDrag = () => {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', end);
    window.removeEventListener('pointercancel', end);
    stopDrag = undefined;
  };
  move(e);
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
}
onBeforeUnmount(() => stopDrag?.());
function nudge(e: KeyboardEvent, channel: 'sv' | 'h' | 'a') {
  if (!['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'].includes(e.key)) return;
  e.preventDefault();
  const delta = e.shiftKey ? 0.1 : 0.01,
    sign = ['ArrowRight', 'ArrowUp'].includes(e.key) ? 1 : -1;
  if (channel === 'h') apply({ h: (hsv.value.h + 360 + sign * delta * 100) % 360 });
  else if (channel === 'a') apply({ a: clamp(hsv.value.a + sign * delta, 0, 1) });
  else if (['ArrowRight', 'ArrowLeft'].includes(e.key)) apply({ s: clamp(hsv.value.s + sign * delta, 0, 1) });
  else apply({ v: clamp(hsv.value.v + sign * delta, 0, 1) });
}
function key(e: KeyboardEvent) {
  if (p.disabled || e.defaultPrevented) return;
  if (['Enter', ' ', 'ArrowDown'].includes(e.key)) {
    e.preventDefault();
    open.value = !open.value;
  } else if (e.key === 'Escape') {
    e.preventDefault();
    open.value = false;
  }
}
</script>

<template>
  <InputPicker
    ref="picker"
    :id="id"
    kind="color-picker"
    :label="label"
    :hint="hint"
    :error="error"
    :size="size"
    :status="status"
    :disabled="disabled"
    :open="open"
    :allow-clear="allowClear"
    :placement="placement"
    :popup-class-name="popupClassName"
    :popup-style="popupStyle"
    @update:open="open = $event"
    @keydown="key"
    role="button"
    has-popup="dialog"
    popup-role="dialog"
    :popup-label="label ?? name"
    :trigger-class="!showText ? 'at-color-picker--compact' : ''"
    :has-value="!!model"
    :aria-label="label ? undefined : model ? t('color.current', { label: name, value: model }) : name"
    @clear="
      last = '';
      model = '';
    "
    @dismiss="complete"
  >
    <span
      :class="['at-color-picker__swatch', !display && 'at-color-picker__swatch--empty']"
      :style="display ? { '--at-swatch': formatColor(display, 'rgb') } : undefined"
      aria-hidden="true"
    />
    <span
      v-if="showText"
      :class="[
        'at-selector__value',
        'at-color-picker__text',
        format === 'hex' && 'at-color-picker__text--hex',
        !model && 'at-selector__placeholder',
      ]"
      >{{ display ? formatColor(display, format) : name }}</span
    >
    <template #popup>
      <div class="at-color-picker__area" :style="{ backgroundColor: hue }" @pointerdown="drag($event, 'sv')"
        ><span
          class="at-color-picker__area-handle"
          :style="{ left: hsv.s * 100 + '%', top: (1 - hsv.v) * 100 + '%', backgroundColor: opaque }"
          role="slider"
          tabindex="0"
          :aria-label="t('color.saturationBrightness')"
          :aria-valuetext="
            t('color.values', { saturation: Math.round(hsv.s * 100), brightness: Math.round(hsv.v * 100) })
          "
          :aria-valuenow="Math.round(hsv.v * 100)"
          @keydown="nudge($event, 'sv')"
      /></div>
      <div class="at-color-picker__sliders"
        ><div
          class="at-color-picker__preview"
          :style="{ '--at-swatch': formatColor(color.rgb, 'rgb') }"
          aria-hidden="true" /><div class="at-color-picker__tracks">
          <div class="at-color-picker__hue" @pointerdown="drag($event, 'h')"
            ><span
              class="at-color-picker__slider-handle"
              :style="{ left: (hsv.h / 360) * 100 + '%', backgroundColor: hue }"
              role="slider"
              tabindex="0"
              :aria-label="t('color.hue')"
              aria-valuemin="0"
              aria-valuemax="360"
              :aria-valuenow="Math.round(hsv.h)"
              @keydown="nudge($event, 'h')"
          /></div>
          <div
            v-if="showAlpha"
            class="at-color-picker__alpha"
            :style="{ '--at-swatch': opaque }"
            @pointerdown="drag($event, 'a')"
            ><span
              class="at-color-picker__slider-handle"
              :style="{ left: hsv.a * 100 + '%', backgroundColor: formatColor(color.rgb, 'rgb') }"
              role="slider"
              tabindex="0"
              :aria-label="t('color.alpha')"
              aria-valuemin="0"
              aria-valuemax="100"
              :aria-valuenow="Math.round(hsv.a * 100)"
              @keydown="nudge($event, 'a')"
          /></div> </div
      ></div>
      <div class="at-color-picker__inputs"
        ><span class="at-color-picker__format">{{ format.toUpperCase() }}</span
        ><Input
          v-model="text"
          class="at-color-picker__input"
          size="sm"
          :aria-label="t('color.value')"
          :spellcheck="false"
          @blur="commit"
          @keydown.enter.prevent="commit"
        /><span v-if="showAlpha" class="at-color-picker__alpha-text"
          >{{ Math.round(hsv.a * 100) }}%</span
        ></div
      >
      <div v-for="group in presets" :key="group.label" class="at-color-picker__presets"
        ><span class="at-popup__group">{{ group.label }}</span
        ><div class="at-color-picker__preset-grid"
          ><button
            v-for="v in group.colors"
            :key="v"
            type="button"
            :class="[
              'at-color-picker__preset',
              parseColor(v) &&
                toHex(parseColor(v)!) === toHex(color.rgb) &&
                'at-color-picker__preset--active',
            ]"
            :style="{ '--at-swatch': v }"
            :aria-label="v"
            :aria-pressed="!!parseColor(v) && toHex(parseColor(v)!) === toHex(color.rgb)"
            @click="preset(v)" /></div
      ></div>
    </template>
  </InputPicker>
</template>
