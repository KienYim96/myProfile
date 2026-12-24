<template>
  <!-- A heading in word and letter spans, for the reveal and the hover effect. Part of the static
       HTML, so nothing shifts once the scripts run; read out as one phrase through the label. -->
  <component :is="tag" :aria-label="text"><template v-for="(word, i) in text.split(' ')" :key="i">{{ i ? ' ' : '' }}<span class="word-wrap" aria-hidden="true"><span class="word"><span v-for="(c, j) in word" :key="j" class="letter">{{ c }}</span></span></span></template></component>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ text: string; tag?: string }>(), { tag: 'h2' })
</script>
