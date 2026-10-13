import { onBeforeUnmount, onMounted } from 'vue'

/**
 * GSAP entrance + scroll-triggered reveals, driven by data attributes:
 *   data-split="words"     split heading into word/letter spans (hover effects)
 *   data-hero-*            hero entrance timeline
 *   data-section-heading   word reveal on scroll
 *   data-reveal            single element reveal
 *   data-reveal-group/-item staggered children
 *   data-counter/-suffix   count-up number
 *   data-code-line         hero code window, typed in line by line
 *   data-hero-marquee      hero client marquee
 *   data-ghost             giant outlined section number
 * Skipped entirely under prefers-reduced-motion (content is already visible).
 */
export function useRevealAnimations() {
  let scrollTrigger: any = null

  // Split into letters for the hover effect, but keep it readable as one phrase
  function splitWords() {
    document.querySelectorAll<HTMLElement>('[data-split="words"]').forEach((el) => {
      if (el.dataset.splitDone === '1') return
      const text = (el.textContent ?? '').trim()
      el.setAttribute('aria-label', text)
      el.innerHTML = text
        .split(/\s+/)
        .filter(Boolean)
        .map((w) => {
          const letters = w.split('').map((c) => `<span class="letter">${c}</span>`).join('')
          return `<span class="word-wrap" aria-hidden="true"><span class="word">${letters}</span></span>`
        })
        .join(' ')
      el.dataset.splitDone = '1'
    })
  }

  onMounted(async () => {
    splitWords()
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

    // ── Hero entrance ─────────────────────────────────────────────────
    const heroWords = document.querySelectorAll('[data-hero-words] .word')
    if (heroWords.length) reveal(heroWords, { yPercent: 110 }, { duration: 1.1, stagger: 0.06, ease: 'expo.out', delay: 0.15 })
    const heroParts: [string, number, number, number][] = [
      ['[data-hero-sub]', 28, 0.9, 0.65],
      ['[data-hero-tag]', 24, 0.8, 0.85],
      ['[data-hero-cta]', 24, 0.8, 1.05]
    ]
    for (const [sel, y, duration, delay] of heroParts) {
      const el = document.querySelector(sel)
      if (el) reveal(el, { y }, { duration, ease: 'expo.out', delay })
    }

    // Code window types in line by line, then the client marquee fades up
    const codeLines = document.querySelectorAll('[data-code-line]')
    if (codeLines.length) {
      gsap.fromTo(codeLines, { clipPath: 'inset(0 100% 0 0)' }, {
        clipPath: 'inset(0 0% 0 0)', duration: 0.32, stagger: 0.07, ease: 'power2.out', delay: 0.7, clearProps: 'clipPath'
      })
    }
    const marquee = document.querySelector('[data-hero-marquee]')
    if (marquee) reveal(marquee, { y: 20 }, { duration: 1, ease: 'expo.out', delay: 1.3 })

    // ── Scroll-triggered reveals ──────────────────────────────────────
    // Giant outlined section numbers drift up into place
    document.querySelectorAll('[data-ghost]').forEach((el) => {
      reveal(el, { yPercent: 25 }, { duration: 1.6, ease: 'expo.out', scrollTrigger: onScroll(el.parentElement!, 'top 70%') })
    })
    document.querySelectorAll('[data-section-heading]').forEach((heading) => {
      const words = heading.querySelectorAll('.word')
      if (words.length) reveal(words, { yPercent: 110 }, { duration: 1.0, stagger: 0.07, ease: 'expo.out', scrollTrigger: onScroll(heading, 'top 85%') })
    })
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      reveal(el, { y: 36 }, { duration: 0.85, ease: 'expo.out', scrollTrigger: onScroll(el) })
    })
    document.querySelectorAll('[data-reveal-group]').forEach((group) => {
      const items = group.querySelectorAll('[data-reveal-item]')
      if (items.length) reveal(items, { y: 40 }, { duration: 0.8, stagger: 0.07, ease: 'expo.out', scrollTrigger: onScroll(group) })
    })
    document.querySelectorAll<HTMLElement>('[data-counter]').forEach((el) => {
      const target = parseInt(el.dataset.counter || '0')
      if (!target) return
      const suffix = el.dataset.suffix || ''
      const obj = { v: 0 }
      el.textContent = 0 + suffix
      gsap.to(obj, {
        v: target, duration: 1.6, ease: 'expo.out',
        scrollTrigger: onScroll(el, 'top 85%'),
        onUpdate: () => { el.textContent = Math.floor(obj.v) + suffix }
      })
    })

    ScrollTrigger.refresh()
  })

  onBeforeUnmount(() => {
    scrollTrigger?.getAll().forEach((t: any) => t.kill())
  })
}
