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
 * never get stuck. In the phone layout (PHONE_LAYOUT) everything stays native.
 */

const SPEED = 1000 // ms per step
const EASE = '0.88,0,0.265,1' // dvlpr.pro's easingcss3 cubic-bezier
const COOLDOWN = 120 // ms after a step before the next one may fire
const TOUCH = ['touchstart', 'touchend', 'touchcancel'] as const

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
let held = false // a finger, or the mouse on the scrollbar, has the page
let swiping = false // from the first touch until settle() has run
let phone = false // the layout `current` was last set in

const zoomed = () => (window.visualViewport?.scale ?? 1) > 1.01
// Off while a video is fullscreen (the wheel would page the site behind it) and while the
// page is pinch-zoomed (scrolling then looks around the enlarged page)
const enabled = () => typeof window !== 'undefined' && !isMobile() && !document.fullscreenElement && !zoomed()
const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight
const absTop = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY
const cardEl = (card: number | null | undefined) =>
  card == null ? null : scroller?.querySelectorAll<HTMLElement>('.role')[card]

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
  // A video that was clicked keeps the arrow and space keys, so let go of it once it's off screen
  const video = document.activeElement
  if (video instanceof HTMLVideoElement && !stops[i]?.section.contains(video)) {
    video.pause()
    video.blur()
  }
}

/** Returns false when the page is already there */
function goToStop(i: number, { focus, duration }: { focus?: HTMLElement | null; duration?: number } = {}) {
  if (!stops.length) return false
  const next = Math.max(0, Math.min(stops.length - 1, i))
  const stop = stops[next]!
  const { x, y } = target(stop)
  applyState(next)
  focus?.focus({ preventScroll: true })

  const dur = duration ?? (prefersReducedMotion() || !gsap ? 0 : SPEED)
  tween?.kill()
  animating = false
  const proxy = { y: window.scrollY, x: scroller?.scrollLeft ?? 0 }
  if (Math.abs(proxy.y - y) <= 2 && Math.abs(proxy.x - x) <= 2) return false
  const apply = () => {
    window.scrollTo(0, proxy.y)
    if (scroller) scroller.scrollLeft = proxy.x
  }
  const done = () => {
    animating = false
    lockUntil = performance.now() + COOLDOWN
  }

  if (!dur) {
    proxy.x = x
    proxy.y = y
    apply()
    done()
    return true
  }
  animating = true
  tween = gsap.to(proxy, { x, y, duration: dur / 1000, ease: 'fullpage', onUpdate: apply, onComplete: done })
  return true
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

/** Phone layout: the section at the middle of the screen (sections can be taller than it) */
function sectionInView() {
  const middle = window.scrollY + window.innerHeight / 2
  let found = 0
  stops.forEach((stop, i) => {
    if (stop.section !== stops[found]!.section && absTop(stop.section) <= middle) found = i
  })
  return found
}

/** Snap to the nearest stop after native scrolling (scrollbar drag, trackpad swipe, find-in-page) */
function settle() {
  if (held) return // letting go schedules another one
  swiping = false
  if (!stops.length) return
  // No snapping here, but keep track so a rotated or resized window stays on the same section
  if (isMobile()) {
    if (phone) current.value = sectionInView() // else onResize still needs the old value
    return
  }
  if (!enabled() || animating) return
  goToStop(nearestStop(), { duration: prefersReducedMotion() ? 0 : 450 })
}

export function goToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  // Take the keyboard position along, as the browser's own jump would: Tab goes on from here
  el.tabIndex = -1
  if (!enabled()) {
    el.focus({ preventScroll: true })
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    return
  }
  const i = stops.findIndex((s) => s.section === el)
  if (i >= 0) goToStop(i, { focus: el })
}

export function goToCard(card: number, focus = false) {
  const i = stops.findIndex((s) => s.card === card)
  if (i >= 0) goToStop(i, { focus: focus ? cardEl(card) : null })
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
    // The open menu scrolls itself on short windows; never page the site behind it
    const menu = (e.target as Element | null)?.closest?.('.overlay-nav, .overlay-backdrop')
    if (menu) {
      if (menu.scrollHeight <= menu.clientHeight) e.preventDefault()
      return
    }
    // Horizontal trackpad swipe on the Experience track: leave native, settle() snaps it
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
    e.preventDefault()

    // Some mice report lines (1) or whole screens (2) instead of pixels
    const dy = e.deltaY * (e.deltaMode === 2 ? window.innerHeight : e.deltaMode === 1 ? 40 : 1)
    const now = performance.now()
    if (now - lastWheel > 200) wheelDeltas.length = 0 // a pause starts a new gesture
    lastWheel = now
    wheelDeltas.push(Math.abs(dy))
    if (wheelDeltas.length > 150) wheelDeltas.shift()

    if (animating || now < lockUntil || Math.abs(dy) < 2) return
    // Lock for a full step even when it was instant, or the rest of the same flick takes more of them
    if (average(10) >= average(70) && goToStop(current.value + Math.sign(dy))) lockUntil = now + SPEED + COOLDOWN
  }

  const onKeydown = (e: KeyboardEvent) => {
    if (!enabled() || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
    const t = e.target as HTMLElement | null
    if (t?.closest?.('input, textarea, select, video, [contenteditable]')) return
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
    // The open menu: let it scroll itself on short windows, and never page the site behind it
    const menu = document.querySelector('.overlay-nav')
    if (menu?.contains(t) && menu.scrollHeight > menu.clientHeight) return
    e.preventDefault()
    if (menu || animating) return
    goToStop(next, { focus: cardEl(stops[next]?.card) })
  }

  // In-page anchor links (hero CTAs etc.) go through the controller
  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return
    // Phone layout: the browser's own jump, made smooth from here on (see main.css)
    document.documentElement.classList.add('smooth')
    if (!enabled()) return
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

  // Never move the page while it is being held
  const hold = () => {
    held = swiping = true
    tween?.kill()
    animating = false
  }
  const release = () => {
    held = false
    onScroll()
  }
  const onTouch = (e: TouchEvent) => (e.touches.length ? hold() : release())
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && e.clientX >= document.documentElement.clientWidth) hold()
  }
  // Chrome sends no pointerup from the scrollbar, so the next move without a button counts too
  const onPointerMove = (e: PointerEvent) => {
    if (held && e.pointerType === 'mouse' && !e.buttons) release()
  }

  let wasZoomed = false
  const onZoom = () => {
    if (wasZoomed && !zoomed()) onScroll()
    wasZoomed = zoomed()
  }

  const onResize = () => {
    clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      buildStops()
      const i = Math.min(current.value, stops.length - 1)
      const wasPhone = phone
      phone = isMobile()
      if (phone && !wasPhone) {
        // Zooming in can switch to the phone layout: stay on the same section or card
        tween?.kill()
        animating = false
        const el = cardEl(stops[i]?.card) ?? stops[i]?.section
        el?.scrollIntoView({ behavior: 'instant' })
      }
      // A toolbar that hides mid-swipe resizes the window too: leave that to settle()
      else if (swiping) onScroll()
      // …or just after it, during the snap: glide on to the new position
      else if (enabled()) goToStop(i, { duration: animating && !prefersReducedMotion() ? 450 : 0 })
    }, 150)
  }

  onMounted(async () => {
    const gsapMod = await import('gsap')
    const { CustomEase } = await import('gsap/CustomEase')
    gsap = (gsapMod as any).gsap || (gsapMod as any).default
    gsap.registerPlugin(CustomEase)
    CustomEase.create('fullpage', EASE)

    buildStops()
    phone = isMobile()
    if (enabled()) goToStop(nearestStop(), { duration: 0 })

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKeydown)
    document.addEventListener('click', onClick)
    window.addEventListener('scroll', onScroll, { passive: true })
    scroller?.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    TOUCH.forEach((t) => window.addEventListener(t, onTouch, { passive: true }))
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerMove)
    window.visualViewport?.addEventListener('resize', onZoom)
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
    TOUCH.forEach((t) => window.removeEventListener(t, onTouch))
    window.removeEventListener('pointerdown', onPointerDown)
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('pointerup', onPointerMove)
    window.visualViewport?.removeEventListener('resize', onZoom)
  })
}
