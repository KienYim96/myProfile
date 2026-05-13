<template>
  <canvas ref="canvasEl" class="particle-bg" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const canvasEl = ref<HTMLCanvasElement | null>(null)
let stopFn: (() => void) | null = null

onMounted(() => {
  const el = canvasEl.value
  if (!el) return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.width  = innerWidth
  el.height = innerHeight

  // Use OffscreenCanvas + Worker to keep animation off the main thread entirely
  if (typeof OffscreenCanvas !== 'undefined' && 'transferControlToOffscreen' in el) {
    const offscreen = el.transferControlToOffscreen()
    const worker = new Worker(new URL('./particle.worker.ts', import.meta.url), { type: 'module' })

    worker.postMessage(
      { type: 'init', canvas: offscreen, w: innerWidth, h: innerHeight, reduced },
      [offscreen]
    )

    const onMove = (e: MouseEvent) => worker.postMessage({ type: 'mouse', x: e.clientX, y: e.clientY })
    let resizeTimer = 0
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        el.width = innerWidth; el.height = innerHeight
        worker.postMessage({ type: 'resize', w: innerWidth, h: innerHeight })
      }, 150)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('resize', onResize)

    stopFn = () => {
      worker.postMessage({ type: 'stop' })
      worker.terminate()
      clearTimeout(resizeTimer)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
    }
    return
  }

  // Fallback: lightweight main-thread canvas at capped 24fps
  const ctx = el.getContext('2d')!
  const N = reduced ? 35 : 55
  const CONNECT = 120, MOUSE_R = 150, MOUSE_F = 0.4
  const PALETTE: [number,number,number][] = [[14,165,233],[99,102,241],[168,85,247],[56,189,248]]

  type P = { x:number; y:number; vx:number; vy:number; ox:number; oy:number; r:number; g:number; b:number }
  let W = innerWidth, H = innerHeight
  let mx = -9999, my = -9999

  const pts: P[] = Array.from({ length: N }, () => {
    const x = Math.random() * W, y = Math.random() * H
    const [r,g,b] = PALETTE[Math.floor(Math.random() * PALETTE.length)]
    return { x, y, ox: x, oy: y, vx: (Math.random()-.5)*.2, vy: (Math.random()-.5)*.2, r, g, b }
  })

  let raf = 0, last = 0
  const FPS = 1000 / 24

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick)
    if (now - last < FPS) return
    last = now
    ctx.clearRect(0, 0, W, H)
    for (let i = 0; i < N; i++) {
      const p = pts[i]
      const dx = p.x - mx, dy = p.y - my, d2 = dx*dx + dy*dy
      if (d2 < MOUSE_R*MOUSE_R && d2 > .25) {
        const d = Math.sqrt(d2), f = (1 - d/MOUSE_R) * MOUSE_F
        p.vx += (dx/d)*f; p.vy += (dy/d)*f
      }
      p.vx += (p.ox - p.x)*.005; p.vy += (p.oy - p.y)*.005
      p.vx *= .93; p.vy *= .93; p.x += p.vx; p.y += p.vy
    }
    for (let i = 0; i < N; i++) {
      for (let j = i+1; j < N; j++) {
        const dx = pts[i].x - pts[j].x
        if (Math.abs(dx) > CONNECT) continue
        const dy = pts[i].y - pts[j].y, d = Math.sqrt(dx*dx+dy*dy)
        if (d >= CONNECT) continue
        const a = ((1 - d/CONNECT)*.4).toFixed(2)
        ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y)
        ctx.strokeStyle = `rgba(${(pts[i].r+pts[j].r)>>1},${(pts[i].g+pts[j].g)>>1},${(pts[i].b+pts[j].b)>>1},${a})`
        ctx.lineWidth = .8; ctx.stroke()
      }
    }
    for (let i = 0; i < N; i++) {
      ctx.beginPath(); ctx.arc(pts[i].x, pts[i].y, 2, 0, Math.PI*2)
      ctx.fillStyle = `rgba(${pts[i].r},${pts[i].g},${pts[i].b},0.7)`; ctx.fill()
    }
  }

  raf = requestAnimationFrame(tick)
  const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY }
  let rt = 0
  const onResize = () => { clearTimeout(rt); rt = window.setTimeout(() => { W = el.width = innerWidth; H = el.height = innerHeight }, 150) }
  window.addEventListener('mousemove', onMove, { passive: true })
  window.addEventListener('resize', onResize)
  stopFn = () => { cancelAnimationFrame(raf); clearTimeout(rt); window.removeEventListener('mousemove', onMove); window.removeEventListener('resize', onResize) }
})

onUnmounted(() => stopFn?.())
</script>

<style scoped>
.particle-bg {
  position: fixed;
  inset: 0;
  width: 100% !important;
  height: 100% !important;
  z-index: 0;
  pointer-events: none;
}
</style>
