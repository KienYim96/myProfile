import { onBeforeUnmount, onMounted } from 'vue'

/**
 * GSAP scroll-triggered reveals, driven by data attributes:
 *   data-section-heading   word reveal on scroll (on a <SplitText>)
 *   data-reveal            single element reveal
 *   data-reveal-group/-item staggered children; the group's value can set its own start,
 *                          e.g. "top bottom" for a low group that never gets above 88%
 *   data-counter           count-up to the number the element shows
 *   data-ghost             giant outlined section number
 * Skipped entirely under prefers-reduced-motion (content is already visible).
 * The hero's entrance is CSS (HeroSection), so it can start with the first paint.
 */
export function useRevealAnimations() {
  let scrollTrigger: any = null

  onMounted(async () => {
    if (prefersReducedMotion()) return

    const gsapMod = await import('gsap')
    const { ScrollTrigger } = await import('gsap/ScrollTrigger')
    const gsap = (gsapMod as any).gsap || (gsapMod as any).default
    gsap.registerPlugin(ScrollTrigger)
    scrollTrigger = ScrollTrigger

    // Explicit fromTo end values: ScrollTrigger.refresh() re-reads computed styles for
    // from() tweens, and CSS transform transitions on cards made it record the offset
    // as the end state. clearProps hands transform back to CSS (hover lifts).
    const reveal = (targets: any, from: object, opts: object) =>
      gsap.fromTo(targets, { opacity: 0, ...from }, { opacity: 1, y: 0, yPercent: 0, clearProps: 'transform,opacity', ...opts })
    const onScroll = (trigger: Element, start = 'top 88%') =>
      ({ trigger, start, toggleActions: 'play none none none' })

    // Whatever is on screen by now has been readable since the first paint: don't hide it again
    const offScreen = (selector: string) =>
      [...document.querySelectorAll<HTMLElement>(selector)].filter((el) => {
        const { top, bottom } = el.getBoundingClientRect()
        return top >= window.innerHeight || bottom <= 0
      })

    // Giant outlined section numbers drift up into place
    offScreen('[data-ghost]').forEach((el) => {
      reveal(el, { yPercent: 25 }, { duration: 1.6, ease: 'expo.out', scrollTrigger: onScroll(el.parentElement!, 'top 70%') })
    })
    offScreen('[data-section-heading]').forEach((heading) => {
      const words = heading.querySelectorAll('.word')
      if (words.length) reveal(words, { yPercent: 110 }, { duration: 1.0, stagger: 0.07, ease: 'expo.out', scrollTrigger: onScroll(heading, 'top 85%') })
    })
    offScreen('[data-reveal]').forEach((el) => {
      reveal(el, { y: 36 }, { duration: 0.85, ease: 'expo.out', scrollTrigger: onScroll(el) })
    })
    const groupStart = (group: Element) => group.getAttribute('data-reveal-group') || undefined
    offScreen('[data-reveal-group]').forEach((group) => {
      const items = group.querySelectorAll('[data-reveal-item]')
      if (items.length) reveal(items, { y: 40 }, { duration: 0.8, stagger: 0.07, ease: 'expo.out', scrollTrigger: onScroll(group, groupStart(group)) })
    })
    offScreen('[data-counter]').forEach((el) => {
      // From the text, which Vue corrects on load; attributes keep their build-time value
      const text = el.textContent ?? ''
      const target = parseInt(text)
      if (!target) return
      const suffix = text.slice(String(target).length)
      const obj = { v: 0 }
      // Together with its group's fade-in: any later and the final number would show first
      const group = el.closest('[data-reveal-group]') ?? el
      gsap.to(obj, {
        v: target, duration: 1.6, ease: 'expo.out',
        scrollTrigger: onScroll(group, groupStart(group)),
        onUpdate: () => { el.textContent = Math.floor(obj.v) + suffix }
      })
    })

    ScrollTrigger.refresh()
  })

  onBeforeUnmount(() => {
    scrollTrigger?.getAll().forEach((t: any) => t.kill())
  })
}
