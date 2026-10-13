import { onBeforeUnmount, onMounted } from 'vue'

/**
 * Desktop: one section per wheel gesture / key press. Handlers bail out when an
 * inner scroller (the horizontal Experience track) already handled the event —
 * those listen in the capture phase and call preventDefault().
 * Under reduced motion the steps jump instantly instead of being disabled:
 * native mandatory snap would otherwise swallow short wheel scrolls.
 */
export function useSectionSnap(selector = 'main > section') {
  const gesture = createWheelGesture()
  const enabled = () => !isMobile()
  const sections = () => Array.from(document.querySelectorAll<HTMLElement>(selector))

  function currentIndex(list: HTMLElement[]) {
    let idx = 0
    list.forEach((s, i) => { if (s.getBoundingClientRect().top <= window.innerHeight * 0.4) idx = i })
    return idx
  }

  function go(target: number) {
    const list = sections()
    const next = Math.max(0, Math.min(list.length - 1, target))
    if (next === currentIndex(list)) return false
    list[next]!.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    gesture.lock(window)
    return true
  }

  const onWheel = (e: WheelEvent) => {
    if (!enabled() || e.defaultPrevented || e.ctrlKey) return
    e.preventDefault()
    const dir = gesture.step(e)
    if (dir) go(currentIndex(sections()) + dir)
  }

  const onKeydown = (e: KeyboardEvent) => {
    if (!enabled() || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
    if (isInteractiveTarget(e.target) && e.key === ' ') return
    if ((e.target as HTMLElement)?.closest?.('input, textarea, select, [contenteditable]')) return

    const list = sections()
    const cur = currentIndex(list)
    let target: number | null = null
    switch (e.key) {
      case 'PageDown': case 'ArrowDown': target = cur + 1; break
      case 'PageUp': case 'ArrowUp': target = cur - 1; break
      case ' ': target = e.shiftKey ? cur - 1 : cur + 1; break
      case 'Home': target = 0; break
      case 'End': target = list.length - 1; break
    }
    if (target === null) return
    e.preventDefault()
    go(target)
  }

  onMounted(() => {
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKeydown)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('wheel', onWheel)
    window.removeEventListener('keydown', onKeydown)
  })
}
