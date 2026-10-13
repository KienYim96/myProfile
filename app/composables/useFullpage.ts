import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * fullPage.js-style navigation (what dvlpr.pro uses), desktop only.
 *
 * The page is a flat list of "stops": each section, with the Experience
 * section expanded into one stop per card. Every wheel gesture / key press
 * moves exactly one stop with a fixed-length eased animation. Position is
 * tracked in `current`, never inferred from pixels while navigating.
 *
 * Wheel gestures use fullPage's acceleration test: a step fires only when the
 * recent wheel deltas are at least as strong as the longer-term average, so
 * decaying trackpad momentum is ignored while a fresh flick (or a steadily
 * spinning mouse wheel) is not. The lock is purely time-based, so it can
 * never get stuck. Below MOBILE_MAX everything stays native.
 */

const SPEED = 1000 // ms per step
const EASE = '0.88,0,0.265,1' // dvlpr.pro's easingcss3 cubic-bezier
const COOLDOWN = 120 // ms after a step before the next one may fire

interface Stop {
  section: HTMLElement
  /** Card index within the Experience track, null for plain sections */
  card: number | null
  /** Pseudo-stop at the very bottom so the footer is reachable */
  end?: boolean
}

// Module-level state so nav components can drive the same controller
const current = ref(0)
const cardIndex = ref(0)
let stops: Stop[] = []
let scroller: HTMLElement | null = null
let gsap: any = null
let tween: any = null
let animating = false
let lockUntil = 0

const enabled = () => typeof window !== 'undefined' && !isMobile()
const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight
const absTop = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY

function buildStops() {
  scroller = document.querySelector<HTMLElement>('.h-scroller')
  const cards = scroller?.querySelectorAll('.role').length ?? 0
  stops = []
  document.querySelectorAll<HTMLElement>('main > section').forEach((section) => {
    if (scroller && section.contains(scroller) && cards) {
      for (let i = 0; i < cards; i++) stops.push({ section, card: i })
    } else {
      stops.push({ section, card: null })
    }
  })
  const last = stops[stops.length - 1]
  if (last && maxScroll() - absTop(last.section) > 10) stops.push({ section: last.section, card: null, end: true })
}

function target(stop: Stop) {
  const y = stop.end ? maxScroll() : Math.min(absTop(stop.section), maxScroll())
  const x = stop.card !== null && scroller ? stop.card * scroller.clientWidth : scroller?.scrollLeft ?? 0
  return { x, y }
}

function applyState(i: number) {
  current.value = i
  const card = stops[i]?.card
  if (card !== null && card !== undefined) cardIndex.value = card
}

function goToStop(i: number, { focus = false, duration }: { focus?: boolean; duration?: number } = {}) {
  if (!stops.length) return
  const next = Math.max(0, Math.min(stops.length - 1, i))
  const stop = stops[next]!
  const { x, y } = target(stop)
  applyState(next)

  const dur = duration ?? (prefersReducedMotion() || !gsap ? 0 : SPEED)
  tween?.kill()
  const proxy = { y: window.scrollY, x: scroller?.scrollLeft ?? 0 }
  const apply = () => {
    window.scrollTo(0, proxy.y)
    if (scroller) scroller.scrollLeft = proxy.x
  }
  const done = () => {
    animating = false
    lockUntil = performance.now() + COOLDOWN
    if (focus && stop.card !== null) {
      scroller?.querySelectorAll<HTMLElement>('.role')[stop.card]?.focus({ preventScroll: true })
    }
  }

  if (!dur) {
    proxy.x = x
    proxy.y = y
    apply()
    done()
    return
  }
  animating = true
  tween = gsap.to(proxy, { x, y, duration: dur / 1000, ease: 'fullpage', onUpdate: apply, onComplete: done })
}

/** Index of the stop closest to the current scroll position */
function nearestStop() {
  let best = 0
  let bestDist = Infinity
  stops.forEach((stop, i) => {
    const { x, y } = target(stop)
    const dx = stop.card !== null && scroller ? Math.abs(scroller.scrollLeft - x) : 0
    const dist = Math.abs(window.scrollY - y) * 10 + dx
    if (dist < bestDist) { bestDist = dist; best = i }
  })
  return best
}

/** Snap to the nearest stop after native scrolling (scrollbar drag, trackpad swipe, find-in-page) */
function settle() {
  if (!enabled() || animating || !stops.length) return
  const i = nearestStop()
  const { x, y } = target(stops[i]!)
  const off = Math.abs(window.scrollY - y) > 2 || (scroller && Math.abs(scroller.scrollLeft - x) > 2)
  if (off) goToStop(i, { duration: prefersReducedMotion() ? 0 : 450 })
  else applyState(i)
}

export function goToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (!enabled()) {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    return
  }
  const i = stops.findIndex((s) => s.section === el)
  if (i >= 0) goToStop(i)
}

export function goToCard(card: number, focus = false) {
  const i = stops.findIndex((s) => s.card === card)
  if (i >= 0) goToStop(i, { focus })
}

/** For components that only display / trigger navigation */
export const useFullpageState = () => ({ current, cardIndex, goToSection, goToCard })

/** Installs the controller — call once, from app.vue */
export function useFullpage() {
  const wheelDeltas: number[] = []
  let lastWheel = 0
  let settleTimer = 0
  let resizeTimer = 0

  const average = (n: number) => {
    const slice = wheelDeltas.slice(-n)
    return slice.reduce((a, b) => a + b, 0) / (slice.length || 1)
  }

  const onWheel = (e: WheelEvent) => {
    if (!enabled() || e.ctrlKey) return
    // Horizontal trackpad swipe on the Experience track: leave native, settle() snaps it
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
    e.preventDefault()

    const now = performance.now()
    if (now - lastWheel > 200) wheelDeltas.length = 0 // a pause starts a new gesture
    lastWheel = now
    wheelDeltas.push(Math.abs(e.deltaY))
    if (wheelDeltas.length > 150) wheelDeltas.shift()

    if (animating || now < lockUntil || Math.abs(e.deltaY) < 2) return
    if (average(10) >= average(70)) goToStop(current.value + Math.sign(e.deltaY))
  }

  const onKeydown = (e: KeyboardEvent) => {
    if (!enabled() || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
    const t = e.target as HTMLElement | null
    if (t?.closest?.('input, textarea, select, [contenteditable]')) return
    if (e.key === ' ' && isInteractiveTarget(t)) return

    const cur = current.value
    let next: number | null = null
    switch (e.key) {
      case 'PageDown': case 'ArrowDown': next = cur + 1; break
      case 'PageUp': case 'ArrowUp': next = cur - 1; break
      case ' ': next = e.shiftKey ? cur - 1 : cur + 1; break
      case 'Home': next = 0; break
      case 'End': next = stops.length - 1; break
      case 'ArrowRight': case 'ArrowLeft': {
        // Left/right only move between cards, never out of the track
        const dir = e.key === 'ArrowRight' ? 1 : -1
        const card = stops[cur]?.card
        const to = stops[cur + dir]?.card
        if (card === null || card === undefined || to === null || to === undefined) return
        next = cur + dir
        break
      }
    }
    if (next === null) return
    e.preventDefault()
    if (animating) return
    goToStop(next, { focus: stops[next]?.card != null })
  }

  // In-page anchor links (hero CTAs etc.) go through the controller
  const onClick = (e: MouseEvent) => {
    if (!enabled() || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return
    const a = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]')
    const id = a?.getAttribute('href')?.slice(1)
    if (!id || id === 'main') return // skip link keeps native focus behaviour
    const el = document.getElementById(id)
    if (!el || !stops.some((s) => s.section === el)) return
    e.preventDefault()
    goToSection(id)
  }

  const onScroll = () => {
    if (animating) return
    clearTimeout(settleTimer)
    settleTimer = window.setTimeout(settle, 150)
  }

  const onResize = () => {
    clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      buildStops()
      if (enabled()) goToStop(Math.min(current.value, stops.length - 1), { duration: 0 })
    }, 150)
  }

  onMounted(async () => {
    const gsapMod = await import('gsap')
    const { CustomEase } = await import('gsap/CustomEase')
    gsap = (gsapMod as any).gsap || (gsapMod as any).default
    gsap.registerPlugin(CustomEase)
    CustomEase.create('fullpage', EASE)

    buildStops()
    if (enabled()) goToStop(nearestStop(), { duration: 0 })

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKeydown)
    document.addEventListener('click', onClick)
    window.addEventListener('scroll', onScroll, { passive: true })
    scroller?.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
  })

  onBeforeUnmount(() => {
    tween?.kill()
    clearTimeout(settleTimer)
    clearTimeout(resizeTimer)
    window.removeEventListener('wheel', onWheel)
    window.removeEventListener('keydown', onKeydown)
    document.removeEventListener('click', onClick)
    window.removeEventListener('scroll', onScroll)
    scroller?.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
  })
}
