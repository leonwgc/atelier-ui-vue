<script setup lang="ts">
import './styles/theme.css';
import './styles/float-button.css';
import { computed, inject } from 'vue';
import { floatShapeKey, type FloatButtonShape, type FloatButtonType } from './internal/layout';
const props = withDefaults(
  defineProps<{
    description?: string;
    icon?: string;
    shape?: FloatButtonShape;
    type?: FloatButtonType;
    htmlType?: 'button' | 'submit' | 'reset';
    tooltip?: string;
    href?: string;
    target?: string;
    badge?: { count?: number; dot?: boolean; overflowCount?: number };
    inline?: boolean;
  }>(),
  { type: 'default', htmlType: 'button', inline: undefined },
);
const group = inject(floatShapeKey, null);
const resolvedShape = computed(() => props.shape ?? group?.value ?? 'circle');
const resolvedInline = computed(() => props.inline ?? !!group);
const count = computed(() => {
  const max = props.badge?.overflowCount ?? 99;
  return (props.badge?.count ?? 0) > max ? max + '+' : props.badge?.count;
});
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :target="target"
    :type="href ? undefined : htmlType"
    :rel="target === '_blank' ? 'noreferrer' : undefined"
    class="at-float-button"
    :class="[
      'at-float-button--' + resolvedShape,
      'at-float-button--' + type,
      {
        'at-float-button--inline': resolvedInline,
        'at-float-button--with-description': description || $slots.description,
      },
    ]"
    :title="tooltip"
    :aria-label="tooltip ?? description"
  >
    <span class="at-float-button__body">
      <span class="at-float-button__icon"
        ><slot name="icon"
          ><slot>{{ icon ?? '↑' }}</slot></slot
        ></span
      >
      <span v-if="description || $slots.description" class="at-float-button__description"
        ><slot name="description">{{ description }}</slot></span
      >
    </span>
    <span
      v-if="badge && (badge.dot || (badge.count ?? 0) > 0)"
      class="at-float-button__badge"
      :class="{ 'at-float-button__badge--dot': badge.dot }"
      aria-hidden="true"
      >{{ badge.dot ? '' : count }}</span
    >
  </component>
</template>
