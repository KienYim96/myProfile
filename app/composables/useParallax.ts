import { onBeforeUnmount, onMounted } from 'vue'

/**
 * Drifts `[data-depth]` elements with the pointer (the value is the distance in px).
 * Uses the separate `translate` property, so CSS can still animate `transform`. Don't put it on
 * an element GSAP reveals: its `clearProps: 'transform'` wipes `translate` too, and the element jumps.
 * Only touches elements in sections that are on screen. The loop stops once settled.
 *
 * The same observer marks sections `offscreen`, which pauses their CSS animations (main.css).
 */
export function useParallax() {
  const live = new Set<HTMLElement>()
  let observer: IntersectionObserver | null = null
  let raf = 0
  let tx = 0, ty = 0, x = 0, y = 0

  const place = (el: HTMLElement) => {
    const d = Number(el.dataset.depth)
    el.style.translate = `${(-x * d).toFixed(2)}px ${(-y * d).toFixed(2)}px`
  }
  const tick = () => {
    x += (tx - x) * 0.07
    y += (ty - y) * 0.07
    const settled = Math.abs(tx - x) + Math.abs(ty - y) < 0.002
    live.forEach(place)
    raf = settled ? 0 : requestAnimationFrame(tick)
  }
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || isMobile()) return
    tx = (e.clientX / window.innerWidth) * 2 - 1
    ty = (e.clientY / window.innerHeight) * 2 - 1
    if (!raf) raf = requestAnimationFrame(tick)
  }

  onMounted(() => {
    observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        e.target.classList.toggle('offscreen', !e.isIntersecting)
        e.target.querySelectorAll<HTMLElement>('[data-depth]').forEach((el) => {
          if (!e.isIntersecting) return live.delete(el)
          live.add(el)
          place(el) // start from the current offset instead of jumping to it on the next move
        })
      }
    }, { rootMargin: '-1px 0px' }) // the sections above and below touch the edge; don't count them
    document.querySelectorAll('main > section').forEach((s) => observer!.observe(s))
    if (!prefersReducedMotion() && window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('pointermove', onMove, { passive: true })
    }
  })
  onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    observer?.disconnect()
    window.removeEventListener('pointermove', onMove)
  })
}
