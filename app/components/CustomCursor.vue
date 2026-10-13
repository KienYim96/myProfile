<template>
  <div v-if="enabled" class="cursor" :class="{ hidden: !visible }" aria-hidden="true">
    <div ref="glow" class="cursor-glow" />
    <div ref="dot" class="cursor-dot" />
    <div ref="ring" class="cursor-ring" :class="{ hover: mode === 'hover', label: !!label, down }">
      <span v-if="label" class="cursor-label">{{ label }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

// Dot follows the pointer exactly; ring (and a soft ambient glow) trail it; the
// ring grows over interactive elements. Elements with data-cursor="text" show that text inside the ring.
const enabled = ref(false)
const visible = ref(false)
const down = ref(false)
const mode = ref<'default' | 'hover'>('default')
const label = ref('')
const dot = ref<HTMLElement | null>(null)
const ring = ref<HTMLElement | null>(null)
const glow = ref<HTMLElement | null>(null)

let raf = 0
const pos = { x: -100, y: -100 }
const ringPos = { x: -100, y: -100 }

function onMove(e: MouseEvent) {
  pos.x = e.clientX
  pos.y = e.clientY
  visible.value = true
  const t = e.target as HTMLElement | null
  const labelled = t?.closest?.<HTMLElement>('[data-cursor]')
  label.value = labelled?.dataset.cursor ?? ''
  mode.value = !label.value && t?.closest?.('a, button, [role="button"]') ? 'hover' : 'default'
}
const onLeave = () => { visible.value = false }
const onDown = () => { down.value = true }
const onUp = () => { down.value = false }

function tick() {
  ringPos.x += (pos.x - ringPos.x) * 0.18
  ringPos.y += (pos.y - ringPos.y) * 0.18
  if (dot.value) dot.value.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
  if (ring.value) ring.value.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`
  // Ambient glow is its own element moved by transform — compositor-only, no repaint
  if (glow.value) glow.value.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`
  raf = requestAnimationFrame(tick)
}

onMounted(() => {
  if (!window.matchMedia('(pointer: fine)').matches || prefersReducedMotion()) return
  enabled.value = true
  document.documentElement.classList.add('has-cursor')
  window.addEventListener('mousemove', onMove, { passive: true })
  document.addEventListener('mouseleave', onLeave)
  window.addEventListener('mousedown', onDown)
  window.addEventListener('mouseup', onUp)
  raf = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  document.documentElement.classList.remove('has-cursor')
  window.removeEventListener('mousemove', onMove)
  document.removeEventListener('mouseleave', onLeave)
  window.removeEventListener('mousedown', onDown)
  window.removeEventListener('mouseup', onUp)
})
</script>

<style scoped>
.cursor { pointer-events: none; transition: opacity 0.3s ease; }
.cursor.hidden { opacity: 0; }
.cursor-glow {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1;
  width: 1200px;
  height: 1200px;
  margin: -600px 0 0 -600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(244, 169, 73, 0.045) 0%, transparent 50%);
  pointer-events: none;
  will-change: transform;
}
.cursor-dot,
.cursor-ring {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10001;
  pointer-events: none;
  border-radius: 50%;
}
.cursor-dot {
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  background: var(--c-accent);
}
.cursor-ring {
  width: 36px;
  height: 36px;
  margin: -18px 0 0 -18px;
  border: 1px solid rgba(244, 169, 73, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: width 0.3s ease, height 0.3s ease, margin 0.3s ease, background 0.3s ease, border-color 0.3s ease;
}
.cursor-ring.hover {
  width: 60px;
  height: 60px;
  margin: -30px 0 0 -30px;
  background: rgba(244, 169, 73, 0.1);
  border-color: rgba(244, 169, 73, 0.8);
}
.cursor-ring.label {
  width: 76px;
  height: 76px;
  margin: -38px 0 0 -38px;
  background: var(--c-accent);
  border-color: var(--c-accent);
}
.cursor-ring.down { width: 28px; height: 28px; margin: -14px 0 0 -14px; }
.cursor-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--c-bg);
}
</style>
