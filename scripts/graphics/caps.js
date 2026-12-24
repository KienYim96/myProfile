import { THREE, shoot, studio } from './rig.js'
const SEG = 160
/** Keycap: rounded square lofted up a tapered side, over a soft shoulder, into a dished top. `w` is the width in key units */
export function capGeo(w = 1) {
  const ex = (w - 1) / 2, rings = []
  const add = (h, y, r) => rings.push([h, y, r])
  add(.5, 0, .09); add(.5, .03, .09)
  for (let i = 1; i <= 10; i++) { const t = i / 10; add(.5 - .115 * Math.pow(t, .85), .03 + .45 * t, .09 + .035 * t) }
  for (let i = 1; i <= 8; i++) { const a = i / 8 * Math.PI / 2; add(.385 - .038 * (1 - Math.cos(a)), .48 + .042 * Math.sin(a), .125) }
  const side = rings.length, top = .347
  for (let i = 1; i <= 22; i++) { const t = 1 - i / 22; add(top * t, .522 - .045 * (1 - Math.pow(t, 2.4)), .125 * t) }
  const pos = [], uv = [], idx = []
  const pt = (h, r, k) => { // walk the rounded rectangle
    const a = k / SEG * Math.PI * 2, cx = h - r, q = Math.floor(k / (SEG / 4)), t = (k % (SEG / 4)) / (SEG / 4)
    const c = [[1, 1], [-1, 1], [-1, -1], [1, -1]][q], b = q * Math.PI / 2
    const ang = b + t * Math.PI / 2 // corners get all the points; straight sides are single quads
    return [c[0] * (cx + ex * (h / .5 > 0 ? Math.min(1, h / top) : 0)) + r * Math.cos(ang), c[1] * cx + r * Math.sin(ang)]
  }
  rings.forEach(([h, y, r]) => { for (let k = 0; k < SEG; k++) { const [x, z] = pt(h, Math.max(r, 1e-4), k); pos.push(x, y, z); uv.push(x / (2 * (top + ex)) + .5, -z / (2 * top) + .5) } })
  const g = new THREE.BufferGeometry()
  for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < SEG; k++) { const a = i * SEG + k, b = i * SEG + (k + 1) % SEG, c = a + SEG, d = b + SEG; idx.push(a, c, b, b, c, d) }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals()
  const s = side * SEG * 6; g.addGroup(0, s - SEG * 6, 0); g.addGroup(s - SEG * 6, idx.length - s + SEG * 6, 1)
  return g
}
const hex = c => '#' + new THREE.Color(c).getHexString()
function tex(draw, bg, fg, w) { const s = 1024, c = document.createElement('canvas'); c.width = s * w; c.height = s; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, c.width, s); g.fillStyle = g.strokeStyle = fg; g.lineCap = g.lineJoin = 'round'; draw(g, c.width, s); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t }
export const text = (s, px = 780, font = "900 {}px 'Source Sans Pro'", dy = 0) => (g, w, h) => { g.font = font.replace('{}', px); g.textAlign = 'center'; const m = g.measureText(s); g.fillText(s, w / 2, h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2 + dy) }
/** tone: dark cap with a lit legend, amber cap, or light cap */
export function cap(draw, tone = 'dark', w = 1) {
  const T = { dark: [0x26262c, 0xffc069, 1.5], amber: [0xe88a1c, 0x231503, 0], light: [0xb9c0cc, 0x17171b, 0], ghost: [0x26262c, 0xe9eef5, .8] }[tone]
  const wu = (w - 1 + .694) / .694
  const side = new THREE.MeshPhysicalMaterial({ color: T[0], roughness: .5, clearcoat: .25, clearcoatRoughness: .5 })
  const top = side.clone(); top.color.set(0xffffff); top.map = tex(draw, hex(T[0]), hex(T[1]), wu)
  if (T[2]) { top.emissive.set(T[1]); top.emissiveIntensity = T[2]; top.emissiveMap = tex(draw, '#000', '#fff', wu) }
  const m = new THREE.Mesh(capGeo(w), [side, top]); m.castShadow = m.receiveShadow = true; m.position.y = -.26
  const o = new THREE.Group(); o.add(m); return o
}
const lw = (g, n) => { g.lineWidth = n }
export const icons = {
  barcode: g => { let x = 230; [46, 22, 70, 22, 46, 22, 90, 34, 22, 56].forEach((w, i) => { g.fillRect(x, 270, w, 480); x += w + 22 }) },
  plus: (g, w, h) => { const c = w / 2, a = 95, b = 270; g.beginPath(); g.roundRect(c - a, c - b, 2 * a, 2 * b, 34); g.roundRect(c - b, c - a, 2 * b, 2 * a, 34); g.fill() },
  candles: g => { lw(g, 30); [[262, 420, 700, 330, 790], [512, 330, 560, 230, 690], [762, 250, 470, 190, 590]].forEach(([x, a, b, c, d]) => { g.beginPath(); g.moveTo(x, c); g.lineTo(x, d); g.stroke(); g.beginPath(); g.roundRect(x - 72, a, 144, b - a, 20); g.fill() }) },
  board: g => { [[230, 500], [440, 330], [650, 420]].forEach(([x, hh]) => { g.beginPath(); g.roundRect(x, 250, 150, hh, 28); g.fill() }) },
  megaphone: g => { g.beginPath(); g.moveTo(300, 420); g.lineTo(430, 420); g.lineTo(700, 260); g.lineTo(700, 760); g.lineTo(430, 600); g.lineTo(300, 600); g.closePath(); lw(g, 40); g.stroke(); g.fill(); g.beginPath(); g.roundRect(350, 640, 110, 150, 30); g.fill(); lw(g, 38); g.beginPath(); g.arc(700, 510, 120, -.9, .9); g.stroke() },
  spark: (g, w) => { const s = (x, y, r) => { g.beginPath(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 - Math.PI / 2, b = a + Math.PI / 2; if (!i) g.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)); g.quadraticCurveTo(x, y, x + r * Math.cos(b), y + r * Math.sin(b)) } g.fill() }; s(470, 550, 300); s(745, 285, 125) },
  enter: (g, w, h) => { const c = w / 2; lw(g, 84); g.beginPath(); g.moveTo(c + 320, 250); g.lineTo(c + 320, 580); g.lineTo(c - 300, 580); g.stroke(); g.beginPath(); g.moveTo(c - 120, 390); g.lineTo(c - 320, 580); g.lineTo(c - 120, 770); g.stroke() }
}
const shot = (draw, tone, rot, { w = 1, px = 640, n = 40 } = {}) => async () => {
  const s = new THREE.Scene(), L = studio(s, { env: .26, key: 1.5, warm: 3.2, cool: 2.4 }), o = cap(draw, tone, w)
  o.rotation.set(...rot); s.add(o)
  const cam = new THREE.PerspectiveCamera(20, 1, .1, 50); cam.position.set(0, 0, 4.75 * (w > 1 ? 1.35 : 1)); cam.lookAt(0, 0, 0)
  return shoot(s, cam, px, px, { n, lights: L.slice(0, 1) })
}
const T = (s, px) => text(s, px)
const mono = (s, px, dy) => text(s, px, "700 {}px 'JetBrains Mono'", dy)
export default {
  'cap-y': shot(T('Y'), 'ghost', [.95, .35, -.28]),
  'cap-c': shot(T('C'), 'light', [.8, -.5, .22]),
  'cap-k': shot(T('K'), 'amber', [.9, .5, .26]),
  'cap-braces': shot(mono('{ }', 520, -10), 'dark', [.85, .5, -.2]),
  'cap-enter': shot(icons.enter, 'amber', [.86, -.42, .18], { w: 1.5 }),
  'role-healthcare': shot(icons.plus, 'dark', [.88, .46, -.2], { px: 800 }),
  'role-fintech': shot(icons.candles, 'dark', [.88, .46, -.2], { px: 800 }),
  'role-delivery': shot(icons.board, 'dark', [.88, .46, -.2], { px: 800 }),
  'role-marketing': shot(icons.megaphone, 'dark', [.88, .46, -.2], { px: 800 }),
  'role-web': shot(mono('</>', 470, -10), 'dark', [.88, .46, -.2], { px: 800 }),
  'role-erp': shot(icons.barcode, 'dark', [.88, .46, -.2], { px: 800 })
}
