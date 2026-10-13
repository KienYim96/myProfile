<template>
  <template v-for="(seg, i) in segments" :key="i">
    <strong v-if="seg.strong">{{ seg.text }}</strong>
    <template v-else>{{ seg.text }}</template>
  </template>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Renders plain text, turning **double-asterisk** spans into <strong>
const props = defineProps<{ text: string }>()

const segments = computed(() =>
  props.text
    .split(/\*\*(.+?)\*\*/g)
    .map((text, i) => ({ text, strong: i % 2 === 1 }))
    .filter((seg) => seg.text)
)
</script>
