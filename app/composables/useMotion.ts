/**
 * Phone layout: sections scroll natively instead of one fixed screen each. Also
 * covers short windows (a phone on its side) and small ones, where a fixed screen
 * would cut content off. The section stylesheets repeat this query, plus `print`;
 * keep them in step. All sizes are in em (1/16 of the px size) so that they follow
 * the visitor's browser font size, as the text does.
 */
export const PHONE_LAYOUT = '(max-width: 47.9375em), (max-height: 37.5em), (max-width: 61.25em) and (max-height: 56.1875em)'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isMobile = () => window.matchMedia(PHONE_LAYOUT).matches

/** Keys on these targets keep their native behaviour (typing, activating buttons/links) */
export function isInteractiveTarget(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null
  if (!el) return false
  return el.isContentEditable || !!el.closest('input, textarea, select, button, a, [role="button"]')
}
