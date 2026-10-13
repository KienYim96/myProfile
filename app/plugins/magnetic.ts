// v-magnetic: element drifts toward the pointer while hovered (desktop, fine pointer only).
// Optional value = strength, e.g. v-magnetic="0.4"
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive<HTMLElement & { __magnetic?: () => void }, number | undefined>('magnetic', {
    getSSRProps: () => ({}),
    mounted(el, binding) {
      if (!window.matchMedia('(pointer: fine)').matches || prefersReducedMotion()) return
      const strength = binding.value ?? 0.3
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - (r.left + r.width / 2)) * strength
        const y = (e.clientY - (r.top + r.height / 2)) * strength
        el.style.transform = `translate(${x}px, ${y}px)`
      }
      const onLeave = () => { el.style.transform = '' }
      el.addEventListener('mousemove', onMove)
      el.addEventListener('mouseleave', onLeave)
      el.__magnetic = () => {
        el.removeEventListener('mousemove', onMove)
        el.removeEventListener('mouseleave', onLeave)
      }
    },
    unmounted(el) {
      el.__magnetic?.()
    }
  })
})
