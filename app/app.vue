<template>
  <NuxtRouteAnnouncer />
  <AnimatedBg />
  <SideRails />
  <MobileNav />
  <NuxtPage />
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'

let rafId = 0
let mouseFn: ((e: MouseEvent) => void) | null = null
let wheelRedirectFn: ((e: WheelEvent) => void) | null = null
let verticalWheelFn: ((e: WheelEvent) => void) | null = null
let scrollTriggerRef: any = null

onMounted(async () => {
  const gsapMod = await import('gsap')
  const { ScrollTrigger } = await import('gsap/ScrollTrigger')
  const gsap = (gsapMod as any).gsap || (gsapMod as any).default
  gsap.registerPlugin(ScrollTrigger)
  scrollTriggerRef = ScrollTrigger

  // Track scroll progress for the top progress bar
  const onScroll = () => {
    const scrolled = window.scrollY
    const total = document.documentElement.scrollHeight - window.innerHeight
    const pct = total > 0 ? scrolled / total : 0
    document.documentElement.style.setProperty('--scroll-pct', String(pct))
    ScrollTrigger.update()
  }
  window.addEventListener('scroll', onScroll, { passive: true })

  requestAnimationFrame(() => {
    // ── Word / letter split ───────────────────────────────────────────
    document.querySelectorAll<HTMLElement>('[data-split="words"]').forEach((el) => {
      if (el.dataset.splitDone === '1') return
      const text = (el.textContent ?? '').trim()
      el.innerHTML = text
        .split(/\s+/)
        .filter(Boolean)
        .map((w) => {
          const letters = w.split('').map((c) => `<span class="letter">${c}</span>`).join('')
          return `<span class="word-wrap"><span class="word">${letters}</span></span>`
        })
        .join(' ')
      el.dataset.splitDone = '1'
    })

    // ── Hero entrance ─────────────────────────────────────────────────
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

    // ── Scroll-triggered reveals ──────────────────────────────────────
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

    // Horizontal scroll handled natively via CSS on #projects

    ScrollTrigger.refresh()
  })

  // ── Vertical debounce — one section per scroll gesture ─────────────
  // Intercepts wheel before CSS snap can skip multiple sections.
  let isVerticalScrolling = false

  const snapSections = () => [
    document.querySelector<HTMLElement>('.hero'),
    document.getElementById('about'),
    document.getElementById('skills'),
    document.getElementById('projects'),
    document.getElementById('contact')
  ].filter(Boolean) as HTMLElement[]

  verticalWheelFn = (e: WheelEvent) => {
    if (window.innerWidth <= 767) return  // native scroll on mobile
    const projectsEl = document.getElementById('projects')
    const inProjects = projectsEl && Math.abs(projectsEl.getBoundingClientRect().top) < 5
    if (inProjects) return  // let wheelRedirectFn handle horizontal

    e.preventDefault()
    if (isVerticalScrolling) return
    if (Math.abs(e.deltaY) < 5) return

    const sections = snapSections()
    let curIdx = 0
    for (let i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= window.innerHeight * 0.4) curIdx = i
    }

    const dir = e.deltaY > 0 ? 1 : -1
    const nextIdx = Math.max(0, Math.min(sections.length - 1, curIdx + dir))
    if (nextIdx === curIdx) return

    isVerticalScrolling = true
    sections[nextIdx].scrollIntoView({ behavior: 'smooth', block: 'start' })
    setTimeout(() => { isVerticalScrolling = false }, 900)
  }

  window.addEventListener('wheel', verticalWheelFn, { passive: false })

  // ── Projects horizontal wheel redirect ─────────────────────────────
  // When #projects is snapped to the top, vertical wheel is redirected
  // to card-by-card horizontal scrolling within the section.
  // At the start/end of cards the event falls through to the CSS y-snap.
  let hScrolling = false
  const projectsEl = document.getElementById('projects')

  wheelRedirectFn = (e: WheelEvent) => {
    if (window.innerWidth <= 767) return  // native scroll on mobile
    if (!projectsEl) return
    const rect = projectsEl.getBoundingClientRect()
    if (Math.abs(rect.top) > 5) return  // not snapped to this section

    const cardWidth = projectsEl.clientWidth
    const scrollLeft = projectsEl.scrollLeft
    const maxScroll = projectsEl.scrollWidth - projectsEl.clientWidth
    const atEnd   = scrollLeft >= maxScroll - 5
    const atStart = scrollLeft <= 5

    if (atEnd   && e.deltaY > 0) return  // fall through → snap to contact
    if (atStart && e.deltaY < 0) return  // fall through → snap to skills

    e.preventDefault()
    if (hScrolling) return

    const currentCard = Math.round(scrollLeft / cardWidth)
    const numCards = Math.round((projectsEl.scrollWidth) / cardWidth)
    const dir = e.deltaY > 0 ? 1 : -1
    const nextCard = Math.max(0, Math.min(numCards - 1, currentCard + dir))

    hScrolling = true
    projectsEl.scrollTo({ left: nextCard * cardWidth, behavior: 'smooth' })
    setTimeout(() => { hScrolling = false }, 800)
  }

  window.addEventListener('wheel', wheelRedirectFn, { passive: false })

  mouseFn = (e: MouseEvent) => {
    document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
    document.documentElement.style.setProperty('--my', `${e.clientY}px`)
  }
  window.addEventListener('mousemove', mouseFn, { passive: true })
})

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId)
  scrollTriggerRef?.getAll().forEach((t: any) => t.kill())
  if (mouseFn) window.removeEventListener('mousemove', mouseFn)
  if (verticalWheelFn) window.removeEventListener('wheel', verticalWheelFn)
  if (wheelRedirectFn) window.removeEventListener('wheel', wheelRedirectFn)
})
</script>
