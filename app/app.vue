<template>
  <NuxtRouteAnnouncer />
  <NuxtPage />
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'

let lenis: any = null
let rafId = 0
let mouseFn: ((e: MouseEvent) => void) | null = null

onMounted(async () => {
  const { default: Lenis } = await import('lenis')
  const gsapMod = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')
  const gsap = (gsapMod as any).gsap || (gsapMod as any).default
  gsap.registerPlugin(ScrollTrigger)

  lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5
  })

  lenis.on('scroll', (e: any) => {
    ScrollTrigger.update()
    const limit = e.limit || (document.documentElement.scrollHeight - window.innerHeight)
    const pct = limit > 0 ? (e.scroll / limit) : 0
    document.documentElement.style.setProperty('--scroll-pct', String(pct))
  })

  const raf = (time: number) => {
    lenis.raf(time)
    rafId = requestAnimationFrame(raf)
  }
  rafId = requestAnimationFrame(raf)

  requestAnimationFrame(() => {
    document.querySelectorAll<HTMLElement>('[data-split="words"]').forEach((el) => {
      if (el.dataset.splitDone === '1') return
      const text = el.textContent ?? ''
      el.innerHTML = text
        .split(/\s+/)
        .map((w) => `<span class="word-wrap"><span class="word">${w}</span></span>`)
        .join(' ')
      el.dataset.splitDone = '1'
    })

    const heroWords = document.querySelectorAll('[data-hero-words] .word')
    if (heroWords.length) {
      gsap.from(heroWords, { yPercent: 110, opacity: 0, duration: 1.1, stagger: 0.06, ease: 'expo.out', delay: 0.15 })
    }

    const heroSub = document.querySelector('[data-hero-sub]')
    if (heroSub) gsap.from(heroSub, { y: 28, opacity: 0, duration: 0.9, ease: 'expo.out', delay: 0.65 })

    const heroTag = document.querySelector('[data-hero-tag]')
    if (heroTag) gsap.from(heroTag, { y: 24, opacity: 0, duration: 0.8, ease: 'expo.out', delay: 0.85 })

    const heroCta = document.querySelector('[data-hero-cta]')
    if (heroCta) gsap.from(heroCta, { y: 24, opacity: 0, duration: 0.8, ease: 'expo.out', delay: 1.05 })

    document.querySelectorAll('[data-section-heading]').forEach((heading) => {
      const words = (heading as HTMLElement).querySelectorAll('.word')
      if (!words.length) return
      gsap.from(words, {
        yPercent: 110, opacity: 0, duration: 1.0, stagger: 0.07, ease: 'expo.out',
        scrollTrigger: { trigger: heading, start: 'top 85%', toggleActions: 'play none none none' }
      })
    })

    document.querySelectorAll('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 36, opacity: 0, duration: 0.85, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      })
    })

    document.querySelectorAll('[data-reveal-group]').forEach((group) => {
      const items = (group as HTMLElement).querySelectorAll('[data-reveal-item]')
      if (!items.length) return
      gsap.from(items, {
        y: 40, opacity: 0, duration: 0.8, stagger: 0.07, ease: 'expo.out',
        scrollTrigger: { trigger: group, start: 'top 88%', toggleActions: 'play none none none' }
      })
    })

    document.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
      const target = parseInt(el.dataset.counter || '0')
      if (!target) return
      const suffix = el.dataset.suffix || ''
      const obj = { v: 0 }
      gsap.to(obj, {
        v: target, duration: 1.6, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
        onUpdate: () => { el.textContent = Math.floor(obj.v) + suffix }
      })
    })

    ScrollTrigger.refresh()
  })

  mouseFn = (e: MouseEvent) => {
    document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
    document.documentElement.style.setProperty('--my', `${e.clientY}px`)
  }
  window.addEventListener('mousemove', mouseFn, { passive: true })
})

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
  lenis?.destroy()
  if (mouseFn) window.removeEventListener('mousemove', mouseFn)
})
</script>
