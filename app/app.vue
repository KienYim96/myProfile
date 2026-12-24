<template>
  <a href="#main" class="skip-link">Skip to content</a>
  <div ref="progress" class="scroll-progress" aria-hidden="true" />
  <NuxtRouteAnnouncer />
  <AnimatedBg />
  <CustomCursor />
  <SiteBrand />
  <template v-if="home">
    <SideRails />
    <MobileNav />
  </template>
  <NuxtPage />
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

// The section nav, paging and reveals belong to the one-page portfolio; a blog post just scrolls.
// They are set up once, so links between the pages must be plain <a> (a full load), not <NuxtLink>.
const home = useRoute().path === '/'
if (home) {
  useRevealAnimations()
  useFullpage()
  useParallax()
}

// Top scroll-progress bar. Written straight to the element's transform:
// a CSS variable on <html> would invalidate every element's style each frame.
const progress = ref<HTMLElement | null>(null)
let raf = 0
const update = () => {
  raf = 0
  const total = document.documentElement.scrollHeight - window.innerHeight
  if (progress.value) progress.value.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  update()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('scroll', onScroll)
})
</script>
