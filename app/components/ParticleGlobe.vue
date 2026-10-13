<template>
  <div class="globe-wrap" aria-hidden="true">
    <canvas ref="canvas" class="globe-canvas" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

const canvas = ref<HTMLCanvasElement | null>(null)
let animId = 0
let renderer: any = null

// Lat/lng → 3D point on sphere surface
function latLngToVec3(lat: number, lng: number, r: number) {
  const phi   = (90 - lat)  * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  return {
    x: -r * Math.sin(phi) * Math.cos(theta),
    y:  r * Math.cos(phi),
    z:  r * Math.sin(phi) * Math.sin(theta)
  }
}

onMounted(async () => {
  if (!canvas.value) return
  const el = canvas.value
  const THREE = await import('three')

  // ── Scene setup ────────────────────────────────────────────────────
  const scene  = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(45, el.clientWidth / el.clientHeight, 0.1, 1000)
  camera.position.z = 2.6

  renderer = new THREE.WebGLRenderer({ canvas: el, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(el.clientWidth, el.clientHeight)
  renderer.setClearColor(0x000000, 0)

  // ── Earth sphere ───────────────────────────────────────────────────
  const loader  = new THREE.TextureLoader()
  const texture = await new Promise<any>(resolve => loader.load('/earthlights1k.jpg', resolve))
  const earth   = new THREE.Mesh(
    new THREE.SphereGeometry(1, 64, 64),
    new THREE.MeshPhongMaterial({ map: texture, specular: new THREE.Color(0x222222), shininess: 10 })
  )
  scene.add(earth)

  // ── Atmosphere glow ────────────────────────────────────────────────
  scene.add(new THREE.Mesh(
    new THREE.SphereGeometry(1.06, 64, 64),
    new THREE.MeshPhongMaterial({ color: 0xf4a949, side: THREE.BackSide, transparent: true, opacity: 0.07 })
  ))

  // ── Lighting ───────────────────────────────────────────────────────
  scene.add(new THREE.AmbientLight(0xffffff, 0.35))
  const sun = new THREE.DirectionalLight(0xffffff, 1.2)
  sun.position.set(5, 3, 5)
  scene.add(sun)

  // ── Kuala Lumpur marker ────────────────────────────────────────────
  const KL = latLngToVec3(3.139, 101.687, 1.02)

  const dot = new THREE.Mesh(
    new THREE.SphereGeometry(0.018, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xf4a949 })
  )
  dot.position.set(KL.x, KL.y, KL.z)
  earth.add(dot)

  const haloMat = new THREE.MeshBasicMaterial({ color: 0xf4a949, transparent: true, opacity: 0.3 })
  const halo = new THREE.Mesh(new THREE.SphereGeometry(0.036, 16, 16), haloMat)
  halo.position.set(KL.x, KL.y, KL.z)
  earth.add(halo)

  // ── Orient globe so KL faces camera at start ───────────────────────
  earth.rotation.y = -(101.687 + 180) * (Math.PI / 180) + Math.PI
  earth.rotation.x = -3.139 * (Math.PI / 180)

  // ── Drag interaction ───────────────────────────────────────────────
  let isDragging  = false
  let prevX = 0, prevY = 0
  let velX  = 0, velY  = 0

  const onPointerDown = (e: PointerEvent) => {
    isDragging = true
    prevX = e.clientX
    prevY = e.clientY
    velX = velY = 0
    el.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: PointerEvent) => {
    if (!isDragging) return
    const dx = e.clientX - prevX
    const dy = e.clientY - prevY
    velX = dx * 0.005
    velY = dy * 0.005
    earth.rotation.y += velX
    earth.rotation.x += velY
    // Clamp vertical tilt so globe doesn't flip
    earth.rotation.x = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, earth.rotation.x))
    prevX = e.clientX
    prevY = e.clientY
  }
  const onPointerUp = () => { isDragging = false }

  el.style.pointerEvents = 'auto'
  el.style.cursor = 'grab'
  el.addEventListener('pointerdown', onPointerDown)
  el.addEventListener('pointermove', onPointerMove)
  el.addEventListener('pointerup',   onPointerUp)
  el.addEventListener('pointerleave', onPointerUp)

  // ── Resize ─────────────────────────────────────────────────────────
  const onResize = () => {
    if (!el.parentElement) return
    const w = el.parentElement.clientWidth
    const h = el.parentElement.clientHeight
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(el.clientWidth, el.clientHeight)
  }
  window.addEventListener('resize', onResize, { passive: true })

  // ── Render loop ────────────────────────────────────────────────────
  let haloScale = 1, haloDir = 1
  const tick = () => {
    animId = requestAnimationFrame(tick)

    if (!isDragging) {
      // Auto-rotate + inertia decay when released
      earth.rotation.y += isDragging ? 0 : (velX *= 0.95) || 0.0008
      earth.rotation.x += (velY *= 0.95)
      earth.rotation.x = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, earth.rotation.x))
    }

    haloScale += 0.01 * haloDir
    if (haloScale > 1.9) haloDir = -1
    if (haloScale < 1.0) haloDir = 1
    halo.scale.setScalar(haloScale)
    haloMat.opacity = 0.3 * (1 - (haloScale - 1) / 0.9)

    renderer.render(scene, camera)
  }
  tick()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(animId)
  renderer?.dispose()
})
</script>

<style scoped>
.globe-wrap {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-left: 4%;
}
.globe-canvas {
  cursor: grab;
}
.globe-canvas:active {
  cursor: grabbing;
}
.globe-canvas {
  width: min(52vh, 52vw);
  height: min(52vh, 52vw);
  opacity: 0.9;
}
@media (max-width: 768px) {
  .globe-wrap {
    justify-content: center;
    padding-left: 0;
    align-items: flex-end;
    padding-bottom: 5vh;
  }
  .globe-canvas { width: min(60vw, 280px); height: min(60vw, 280px); opacity: 0.5; }
}
@media (prefers-reduced-motion: reduce) {
  .globe-wrap { display: none; }
}
</style>
