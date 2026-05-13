<template>
  <ClientOnly>
    <ThreeBackground />
  </ClientOnly>
  <DefaultTheme.Layout />
</template>

<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vitepress'
import ThreeBackground from './ThreeBackground.vue'

const REVEAL = '.timeline-item, .bento-cell, .stat-item, .card, .contact-card, .post-item, .intro-box, .section-eyebrow, .section-heading, .subsection-heading, .strength-item'

let revealObs: IntersectionObserver | null = null
let batchCount = 0
let batchTimer: ReturnType<typeof setTimeout> | null = null
let mouseFn: ((e: MouseEvent) => void) | null = null
let scrollFn: (() => void) | null = null

function initReveal() {
  revealObs?.disconnect()
  batchCount = 0
  if (batchTimer) clearTimeout(batchTimer)

  revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const el = entry.target as HTMLElement
        el.style.transitionDelay = `${Math.min(batchCount * 0.075, 0.38)}s`
        el.classList.add('visible')
        revealObs?.unobserve(el)
        batchCount++
        if (batchTimer) clearTimeout(batchTimer)
        batchTimer = setTimeout(() => { batchCount = 0 }, 650)
      })
    },
    { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
  )

  document.querySelectorAll(REVEAL).forEach((el) => {
    el.classList.add('reveal')
    revealObs!.observe(el)
  })
}

function initCounters() {
  document.querySelectorAll('.stat-number').forEach((el) => {
    const text = el.textContent ?? ''
    const num = parseInt(text)
    if (!num) return
    const suffix = text.replace(/^\d+/, '')
    let started = false

    const obs = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting || started) return
      started = true
      obs.disconnect()
      const duration = 1000
      const start = performance.now()
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        el.textContent = Math.floor(eased * num) + suffix
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.5 })

    obs.observe(el)
  })
}

const router = useRouter()

onMounted(() => {
  initReveal()
  initCounters()

  router.onAfterRouteChanged = () => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      initReveal()
      initCounters()
    }))
  }

  mouseFn = (e: MouseEvent) => {
    document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
    document.documentElement.style.setProperty('--my', `${e.clientY}px`)
  }
  window.addEventListener('mousemove', mouseFn, { passive: true })

  scrollFn = () => {
    const el = document.documentElement
    const pct = el.scrollTop / (el.scrollHeight - el.clientHeight) || 0
    el.style.setProperty('--scroll-pct', pct.toString())
  }
  window.addEventListener('scroll', scrollFn, { passive: true })
})

onUnmounted(() => {
  revealObs?.disconnect()
  if (mouseFn) window.removeEventListener('mousemove', mouseFn)
  if (scrollFn) window.removeEventListener('scroll', scrollFn)
  if (batchTimer) clearTimeout(batchTimer)
})
</script>
