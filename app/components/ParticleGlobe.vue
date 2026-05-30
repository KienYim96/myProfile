<template>
  <div class="globe-wrap" aria-hidden="true">
    <div id="globe-particles" class="globe-canvas"></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'

let container: any = null

onMounted(async () => {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore — @tsparticles/engine ships no bundled types
  const { tsParticles } = await import('@tsparticles/engine')
  // @ts-ignore
  const { loadSlim } = await import('@tsparticles/slim')
  await loadSlim(tsParticles)

  container = await tsParticles.load({
    id: 'globe-particles',
    options: {
      fullScreen: { enable: false },
      background: { color: 'transparent' },
      fpsLimit: 60,
      particles: {
        number: { value: 90, density: { enable: true } },
        color: { value: ['#f4a949', '#9ae17b', '#a855f7', '#f0f8ff'] },
        links: {
          enable: true,
          distance: 110,
          color: '#f4a949',
          opacity: 0.25,
          width: 1
        },
        move: {
          enable: true,
          speed: 0.6,
          direction: 'none',
          outModes: { default: 'bounce' }
        },
        opacity: { value: 0.6 },
        size: { value: { min: 1, max: 2.5 } }
      },
      interactivity: {
        events: { onHover: { enable: true, mode: 'grab' } },
        modes: { grab: { distance: 140, links: { opacity: 0.5 } } }
      },
      detectRetina: true
    }
  })
})

onBeforeUnmount(() => {
  container?.destroy?.()
  container = null
})
</script>

<style scoped>
.globe-wrap {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  -webkit-mask-image: radial-gradient(ellipse 55% 55% at 50% 45%, #000 35%, transparent 75%);
  mask-image: radial-gradient(ellipse 55% 55% at 50% 45%, #000 35%, transparent 75%);
}
.globe-canvas {
  width: 100%;
  height: 100%;
}
@media (prefers-reduced-motion: reduce) {
  .globe-wrap { display: none; }
}
</style>
