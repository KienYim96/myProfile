/** Desktop-only behaviours (section snap, wheel redirects) are disabled below this width */
export const MOBILE_MAX = 767

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isMobile = () => window.innerWidth <= MOBILE_MAX

/** Keys on these targets keep their native behaviour (typing, activating buttons/links) */
export function isInteractiveTarget(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null
  if (!el) return false
  return el.isContentEditable || !!el.closest('input, textarea, select, button, a, [role="button"]')
}

/**
 * Gesture lock shared by the wheel handlers: accumulates wheel delta until a
 * threshold, then locks until the triggered scroll has ended AND the wheel has
 * been quiet for a moment — so trackpad inertia can't fire a second step.
 */
export function createWheelGesture(threshold = 50, quietMs = 200, maxLockMs = 1200) {
  let acc = 0
  let locked = false
  let lastWheel = 0

  function release() {
    if (performance.now() - lastWheel < quietMs) {
      setTimeout(release, quietMs)
      return
    }
    locked = false
    acc = 0
  }

  return {
    isLocked: () => locked,
    /** Feed a wheel event; returns -1 / 1 when a step should fire, else 0 */
    step(e: WheelEvent): -1 | 0 | 1 {
      const now = performance.now()
      if (now - lastWheel > quietMs) acc = 0
      lastWheel = now
      if (locked) return 0
      acc += e.deltaY
      if (Math.abs(acc) < threshold) return 0
      const dir = acc > 0 ? 1 : -1
      acc = 0
      return dir
    },
    /** Lock until `scroller` finishes scrolling (scrollend, with a timeout fallback) */
    lock(scroller: HTMLElement | Window) {
      locked = true
      let done = false
      const finish = () => {
        if (done) return
        done = true
        scroller.removeEventListener('scrollend', finish)
        release()
      }
      if ('onscrollend' in window) scroller.addEventListener('scrollend', finish, { once: true })
      setTimeout(finish, 'onscrollend' in window ? maxLockMs : 900)
    }
  }
}
