import * as THREE from 'three'
import { RoomEnvironment } from '/three/examples/jsm/environments/RoomEnvironment.js'
export { THREE }
const canvas = document.createElement('canvas')
export const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true })
R.setPixelRatio(1); R.setClearColor(0, 0)
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap
const pm = new THREE.PMREMGenerator(R)
export const ENV = pm.fromScene(new RoomEnvironment(), 0.04).texture
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(20261)
export const rand = rnd
/** Average many frames with jittered lights and camera: soft shadows and clean edges */
export async function shoot(scene, cam, w, h, { n = 40, lights = [], spread = 1.2, type = 'image/webp', q = 0.88 } = {}) {
  R.setSize(w, h, false)
  const gl = R.getContext(), buf = new Uint8Array(w * h * 4), acc = new Float32Array(w * h * 4)
  const home = lights.map(l => l.position.clone())
  for (let i = 0; i < n; i++) {
    lights.forEach((l, k) => l.position.copy(home[k]).add(new THREE.Vector3((rnd() - .5) * spread * 2, (rnd() - .5) * spread * 2, (rnd() - .5) * spread * 2)))
    cam.setViewOffset(w, h, rnd() - .5, rnd() - .5, w, h)
    R.render(scene, cam); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, buf)
    for (let p = 0; p < buf.length; p++) acc[p] += buf[p]
  }
  lights.forEach((l, k) => l.position.copy(home[k])); cam.clearViewOffset()
  const o = document.createElement('canvas'); o.width = w; o.height = h
  const g = o.getContext('2d'), im = g.createImageData(w, h)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const s = ((h - 1 - y) * w + x) * 4, d = (y * w + x) * 4, a = acc[s + 3] / n
    const k = a > 0 ? 255 / a / n : 0
    im.data[d] = acc[s] * k; im.data[d + 1] = acc[s + 1] * k; im.data[d + 2] = acc[s + 2] * k; im.data[d + 3] = a
  }
  g.putImageData(im, 0, 0)
  return o.toDataURL(type, q)
}
export function studio(scene, { env = .35, key = 2.2, warm = 5, cool = 3 } = {}) {
  scene.environment = ENV; scene.environmentIntensity = env
  const mk = (c, i, x, y, z, sh) => { const l = new THREE.DirectionalLight(c, i); l.position.set(x, y, z); if (sh) { l.castShadow = true; l.shadow.mapSize.set(2048, 2048); const s = l.shadow.camera; s.left = s.bottom = -4; s.right = s.top = 4; s.near = .1; s.far = 30; l.shadow.bias = -.0006; l.shadow.normalBias = .02; l.shadow.radius = 4 } scene.add(l); return l }
  return [mk(0xffffff, key, 2.5, 6, 4.5, true), mk(0xffb45e, warm, -6, 2, -2.5), mk(0x9a6bff, cool, 6, .5, -3)]
}
