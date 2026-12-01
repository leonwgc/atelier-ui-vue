<script setup lang="ts">
import './styles/theme.css';
import './styles/transition.css';
import { provide, TransitionGroup as VueTransitionGroup } from 'vue';
import { groupKey, groupLeaves } from './internal/transition';
provide(groupKey, true);
function leave(element: Element, done: () => void) {
  const handle = groupLeaves.get(element);
  if (handle) handle(done);
  else done();
}
</script>

<template>
  <VueTransitionGroup tag="div" class="at-transition-group" :css="false" @leave="leave"
    ><slot
  /></VueTransitionGroup>
</template>
