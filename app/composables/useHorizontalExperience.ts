import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/**
 * Card-by-card navigation for the horizontal Experience track. While the
 * section is snapped to the top, vertical wheel / arrow keys move between
 * cards; at either end the event is left for the section snap to handle.
 * Listeners use the capture phase so they run before useSectionSnap.
 */
export function useHorizontalExperience(scroller: Ref<HTMLElement | null>, count: number) {
  const index = ref(0)
  const gesture = createWheelGesture()

  const enabled = () => !isMobile()
  const isSnapped = () => {
    const el = scroller.value
    return !!el && Math.abs(el.getBoundingClientRect().top) <= 5
  }

  function goTo(i: number, focus = false) {
    const el = scroller.value
    if (!el) return
    const next = Math.max(0, Math.min(count - 1, i))
    el.scrollTo({ left: next * el.clientWidth, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    index.value = next
    if (focus) el.querySelectorAll<HTMLElement>('.role')[next]?.focus({ preventScroll: true })
  }

  const canMove = (dir: number) => (dir > 0 ? index.value < count - 1 : index.value > 0)

  const onWheel = (e: WheelEvent) => {
    if (!enabled() || !isSnapped() || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
    // Swallow trailing inertia from a card step so it can't also trigger a section snap
    if (gesture.isLocked()) { e.preventDefault(); return }
    const dir = Math.sign(e.deltaY)
    if (!dir || !canMove(dir)) return // at an end → let the section snap take over
    e.preventDefault()
    const step = gesture.step(e)
    if (step) {
      goTo(index.value + step)
      gesture.lock(scroller.value!)
    }
  }

  const onKeydown = (e: KeyboardEvent) => {
    if (!enabled() || !isSnapped() || e.altKey || e.ctrlKey || e.metaKey) return
    if ((e.target as HTMLElement)?.closest?.('input, textarea, select, [contenteditable]')) return
    const dir = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[e.key]
    if (!dir || !canMove(dir)) return
    e.preventDefault()
    goTo(index.value + dir, true)
  }

  // Keep index in sync with native horizontal scrolling (trackpad swipe, scrollbar)
  const onScroll = () => {
    const el = scroller.value
    if (el) index.value = Math.round(el.scrollLeft / el.clientWidth)
  }

  onMounted(() => {
    window.addEventListener('wheel', onWheel, { passive: false, capture: true })
    window.addEventListener('keydown', onKeydown, { capture: true })
    scroller.value?.addEventListener('scroll', onScroll, { passive: true })
  })
  onBeforeUnmount(() => {
    window.removeEventListener('wheel', onWheel, { capture: true })
    window.removeEventListener('keydown', onKeydown, { capture: true })
    scroller.value?.removeEventListener('scroll', onScroll)
  })

  return { index, goTo }
}
