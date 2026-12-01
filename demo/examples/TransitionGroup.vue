<script setup lang="ts">
import { ref } from 'vue';
import { Button } from 'atelier-ui-vue/button';
import { Transition as AtTransition } from 'atelier-ui-vue/transition';
import { TransitionGroup as AtTransitionGroup } from 'atelier-ui-vue/transition-group';
const visible = ref(true);
const finished = ref(0);
</script>

<template>
  <Button @click="visible = !visible">{{ visible ? 'Remove' : 'Restore' }}</Button>
  <AtTransitionGroup>
    <AtTransition v-if="visible" key="canvas" :timeout="250" exit="Leaving canvas" @exited="finished++">Canvas</AtTransition>
    <AtTransition key="paper">Paper</AtTransition>
  </AtTransitionGroup>
  <output>{{ finished }}</output>
</template>
