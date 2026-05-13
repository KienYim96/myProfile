// Runs entirely off the main thread via OffscreenCanvas

const PALETTE: [number, number, number][] = [
  [14, 165, 233],
  [99, 102, 241],
  [168, 85, 247],
  [56, 189, 248],
]

const CONNECT = 130
const MOUSE_R = 160
const MOUSE_F = 0.45

type P = { x: number; y: number; vx: number; vy: number; ox: number; oy: number; r: number; g: number; b: number }

let ctx: OffscreenCanvasRenderingContext2D | null = null
let W = 0, H = 0
let pts: P[] = []
let mx = -9999, my = -9999
let raf = 0
let running = false

function spawn(n: number) {
  pts = Array.from({ length: n }, () => {
    const x = Math.random() * W
    const y = Math.random() * H
    const [r, g, b] = PALETTE[Math.floor(Math.random() * PALETTE.length)]
    return { x, y, ox: x, oy: y, vx: (Math.random() - 0.5) * 0.2, vy: (Math.random() - 0.5) * 0.2, r, g, b }
  })
}

function tick() {
  if (!running || !ctx) return
  raf = requestAnimationFrame(tick)

  ctx.clearRect(0, 0, W, H)
  const N = pts.length

  for (let i = 0; i < N; i++) {
    const p = pts[i]
    const dx = p.x - mx
    const dy = p.y - my
    const d2 = dx * dx + dy * dy
    if (d2 < MOUSE_R * MOUSE_R && d2 > 0.25) {
      const d = Math.sqrt(d2)
      const f = (1 - d / MOUSE_R) * MOUSE_F
      p.vx += (dx / d) * f
      p.vy += (dy / d) * f
    }
    p.vx += (p.ox - p.x) * 0.005
    p.vy += (p.oy - p.y) * 0.005
    p.vx *= 0.93
    p.vy *= 0.93
    p.x += p.vx
    p.y += p.vy
  }

  for (let i = 0; i < N; i++) {
    for (let j = i + 1; j < N; j++) {
      const dx = pts[i].x - pts[j].x
      if (Math.abs(dx) > CONNECT) continue
      const dy = pts[i].y - pts[j].y
      const d = Math.sqrt(dx * dx + dy * dy)
      if (d >= CONNECT) continue
      const a = ((1 - d / CONNECT) * 0.42).toFixed(2)
      const r = (pts[i].r + pts[j].r) >> 1
      const g = (pts[i].g + pts[j].g) >> 1
      const b = (pts[i].b + pts[j].b) >> 1
      ctx.beginPath()
      ctx.moveTo(pts[i].x, pts[i].y)
      ctx.lineTo(pts[j].x, pts[j].y)
      ctx.strokeStyle = `rgba(${r},${g},${b},${a})`
      ctx.lineWidth = 0.8
      ctx.stroke()
    }
  }

  for (let i = 0; i < N; i++) {
    const p = pts[i]
    ctx.beginPath()
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},0.7)`
    ctx.fill()
  }
}

self.onmessage = (e: MessageEvent) => {
  const { type } = e.data
  if (type === 'init') {
    const { canvas, w, h, reduced } = e.data
    ctx = (canvas as OffscreenCanvas).getContext('2d')!
    W = w; H = h
    spawn(reduced ? 40 : 70)
    running = true
    tick()
  } else if (type === 'mouse') {
    mx = e.data.x; my = e.data.y
  } else if (type === 'resize') {
    W = e.data.w; H = e.data.h
    spawn(pts.length)
  } else if (type === 'stop') {
    running = false
    cancelAnimationFrame(raf)
  }
}
