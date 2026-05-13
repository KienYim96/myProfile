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

let lenis: any = null
let gsapInstance: any = null
let ScrollTrigger: any = null
let rafId = 0
let mouseFn: ((e: MouseEvent) => void) | null = null

// Split a heading into word spans so each word can animate independently
function splitWords(el: HTMLElement) {
  if (el.dataset.split === '1') return
  const html = el.innerHTML.replace(/\s*<br\s*\/?>\s*/gi, '|||BR|||')
  const plain = html.replace(/<[^>]+>/g, '')
  const lines = plain.split('|||BR|||')
  el.innerHTML = lines
    .map(line =>
      line
        .trim()
        .split(/\s+/)
        .map(w => `<span class="word-wrap"><span class="word">${w}</span></span>`)
        .join(' ')
    )
    .join('<br>')
  el.dataset.split = '1'
}

async function initAnimations() {
  if (typeof window === 'undefined') return
  const { default: Lenis } = await import('lenis')
  const gsapMod = await import('gsap')
  const { ScrollTrigger: ST } = await import('gsap/ScrollTrigger')
  gsapInstance = (gsapMod as any).gsap || (gsapMod as any).default
  ScrollTrigger = ST
  gsapInstance.registerPlugin(ScrollTrigger)

  lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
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

  // Hero word-by-word entrance
  const heroName = document.querySelector('.VPHero .name .clip') as HTMLElement | null
  const heroText = document.querySelector('.VPHero .text') as HTMLElement | null
  const heroTag = document.querySelector('.VPHero .tagline') as HTMLElement | null

  if (heroName) {
    splitWords(heroName)
    gsapInstance.from(heroName.querySelectorAll('.word'), {
      yPercent: 110,
      opacity: 0,
      duration: 1.1,
      stagger: 0.06,
      ease: 'expo.out',
      delay: 0.15,
    })
  }
  if (heroText) {
    splitWords(heroText)
    gsapInstance.from(heroText.querySelectorAll('.word'), {
      yPercent: 110,
      opacity: 0,
      duration: 0.9,
      stagger: 0.04,
      ease: 'expo.out',
      delay: 0.55,
    })
  }
  if (heroTag) {
    gsapInstance.from(heroTag, {
      y: 28,
      opacity: 0,
      duration: 0.9,
      ease: 'expo.out',
      delay: 0.9,
    })
  }

  // Section heading word reveal — scroll-triggered
  document.querySelectorAll('.section-heading').forEach((el) => {
    const heading = el as HTMLElement
    splitWords(heading)
    gsapInstance.from(heading.querySelectorAll('.word'), {
      yPercent: 110,
      opacity: 0,
      duration: 1.0,
      stagger: 0.07,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: heading,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    })
  })

  document.querySelectorAll('.section-eyebrow, .intro-box, .subsection-heading').forEach((el) => {
    gsapInstance.from(el, {
      y: 32,
      opacity: 0,
      duration: 0.9,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
    })
  })

  const cardSelectors = '.timeline-item, .bento-cell, .stat-item, .contact-card, .strength-item'
  document.querySelectorAll(cardSelectors).forEach((el, i) => {
    const groupIndex = i % 6
    gsapInstance.from(el, {
      y: 44,
      opacity: 0,
      scale: 0.985,
      duration: 0.85,
      delay: groupIndex * 0.04,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    })
  })

  // Counter animation
  document.querySelectorAll('.stat-number').forEach((el) => {
    const text = el.textContent ?? ''
    const num = parseInt(text)
    if (!num) return
    const suffix = text.replace(/^\d+/, '')
    const obj = { v: 0 }
    gsapInstance.to(obj, {
      v: num,
      duration: 1.4,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
      onUpdate: () => { el.textContent = Math.floor(obj.v) + suffix },
    })
  })

  ScrollTrigger.refresh()
}

const router = useRouter()

onMounted(() => {
  initAnimations()

  router.onAfterRouteChanged = () => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      ScrollTrigger?.getAll().forEach((t: any) => t.kill())
      initAnimations()
    }))
  }

  mouseFn = (e: MouseEvent) => {
    document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
    document.documentElement.style.setProperty('--my', `${e.clientY}px`)
  }
  window.addEventListener('mousemove', mouseFn, { passive: true })
})

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
  lenis?.destroy()
  ScrollTrigger?.getAll().forEach((t: any) => t.kill())
  if (mouseFn) window.removeEventListener('mousemove', mouseFn)
})
</script>
