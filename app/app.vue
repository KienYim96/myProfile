<template>
  <a href="#main" class="skip-link">Skip to content</a>
  <NuxtRouteAnnouncer />
  <AnimatedBg />
  <CustomCursor />
  <SiteBrand />
  <SideRails />
  <MobileNav />
  <NuxtPage />
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'

useRevealAnimations()
useFullpage()

// Scroll progress bar + cursor-follow glow (CSS custom properties)
const onScroll = () => {
  const total = document.documentElement.scrollHeight - window.innerHeight
  document.documentElement.style.setProperty('--scroll-pct', String(total > 0 ? window.scrollY / total : 0))
}
const onMouse = (e: MouseEvent) => {
  document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
  document.documentElement.style.setProperty('--my', `${e.clientY}px`)
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('mousemove', onMouse, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('mousemove', onMouse)
})
</script>
