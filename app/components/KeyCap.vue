<template>
  <!-- Three layers, one per kind of motion: GSAP reveals the outer one, useParallax
       drifts the middle one, and CSS floats the image -->
  <div class="cap" data-reveal-item>
    <div :data-depth="depth">
      <img :src="asset(`/graphics/${name}.webp`)" width="640" height="640" alt="" decoding="async" :loading="eager ? 'eager' : 'lazy'" :style="{ animationDuration: `${seconds}s`, animationDelay: `${-seconds * phase}s` }" />
    </div>
  </div>
</template>

<script setup lang="ts">
/** A floating 3D keycap from public/graphics. Decorative: give the parent aria-hidden. */
withDefaults(defineProps<{
  /** File name in public/graphics, without the extension */
  name: string
  /** Pixels it drifts with the pointer; higher feels closer */
  depth?: number
  /** Length of one float cycle, and where in the cycle it starts (0–1) */
  seconds?: number
  phase?: number
  eager?: boolean
}>(), { depth: 14, seconds: 9, phase: 0, eager: false })
const asset = usePublicAsset()
</script>

<style scoped>
.cap img {
  display: block;
  width: 100%;
  height: auto;
  animation: cap-float 9s ease-in-out infinite;
}
@keyframes cap-float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-14px) rotate(3deg); }
}
</style>
