/** Desktop-only behaviours (fullpage scrolling) are disabled below this width */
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
