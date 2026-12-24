import { THREE, shoot, studio, rand } from './rig.js'
import { RoundedBoxGeometry } from '/three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { cap, icons } from './caps.js'
const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .6, metalness: .1, ...o })
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o }
const glow = (color, i = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(i), toneMapped: false })

/* ── Skyline ─────────────────────────────────────────────────── */
/** Night facade: a grid of windows, some lit. `rows`/`cols` in texture space */
function facade(cols, rows, lit = .4, { band = false, base = '#17171c', warm = .8 } = {}) {
  const u = 16, c = document.createElement('canvas'), e = document.createElement('canvas'); c.width = e.width = cols * u; c.height = e.height = rows * u
  const g = c.getContext('2d'), h = e.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, c.width, c.height); h.fillStyle = '#000'; h.fillRect(0, 0, c.width, c.height)
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const on = rand() < lit, a = .35 + rand() * .65
    if (band) { h.fillStyle = `rgba(255,190,105,${on ? a : .1})`; h.fillRect(x * u, y * u + 4, u, 6) }
    else if (on) { h.fillStyle = rand() < warm ? `rgba(255,184,92,${a})` : `rgba(200,220,255,${a * .8})`; h.fillRect(x * u + 4, y * u + 4, 8, 7) }
  }
  const t = x => { const k = new THREE.CanvasTexture(x); k.colorSpace = THREE.SRGBColorSpace; k.wrapS = k.wrapT = THREE.RepeatWrapping; k.anisotropy = 8; return k }
  return M(0xffffff, { map: t(c), emissiveMap: t(e), emissive: 0xffffff, emissiveIntensity: 1.15, roughness: .55 })
}
const block = (w, h, d, x, z, lit = .32) => { const m = mesh(new THREE.BoxGeometry(w, h, d), facade(Math.max(3, Math.round(w * 9)), Math.round(h * 9), lit), x, h / 2, z); return m }
const steel = M(0x4a4a55, { roughness: .35, metalness: .6 })
function star(r, h, lobes = 8, k = .16) { // the eight-pointed floor plan of the Twin Towers
  const s = new THREE.Shape(); const n = 128
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, q = r * (1 - k / 2 + k / 2 * Math.cos(a * lobes)); i ? s.lineTo(q * Math.cos(a), q * Math.sin(a)) : s.moveTo(q, 0) }
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2)
  const p = g.attributes.position, uv = g.attributes.uv
  for (let i = 0; i < p.count; i++) uv.setXY(i, Math.atan2(p.getZ(i), p.getX(i)) / Math.PI / 2 + .5, p.getY(i) / 4.4)
  return g
}
function petronas(x, z) {
  const o = new THREE.Group(), f = facade(56, 44, .72, { band: true, base: '#24242b' })
  ;[[.47, 0, 3.1], [.42, 3.1, .5], [.35, 3.6, .42], [.27, 4.02, .32], [.19, 4.34, .24]].forEach(([r, y, h]) => { o.add(mesh(star(r, h), f, 0, y)); const rim = mesh(new THREE.TorusGeometry(r * .93, .014, 8, 64), glow(0xffc983, .9), 0, y + h); rim.rotation.x = Math.PI / 2; o.add(rim) })
  o.add(mesh(new THREE.ConeGeometry(.12, .34, 24), steel, 0, 4.75), mesh(new THREE.CylinderGeometry(.012, .03, .9, 12), steel, 0, 5.3), mesh(new THREE.SphereGeometry(.05, 16, 12), glow(0xffd9a0, 1), 0, 5.02))
  o.position.set(x, 0, z); return o
}
function klcc(x, z) {
  const o = new THREE.Group(), gap = .92; o.add(petronas(-gap / 1.25, 0), petronas(gap / 1.25, 0))
  const f = facade(40, 26, .6, { band: true, base: '#24242b' })
  ;[-1, 1].forEach(s => o.add(mesh(new THREE.CylinderGeometry(.25, .25, 2.35, 40), f, s * 1.32, 1.17, .12)))
  o.add(mesh(new THREE.BoxGeometry(.72, .13, .14), M(0x6a6a76, { emissive: 0xffc27a, emissiveIntensity: .8 }), 0, 1.92))
  ;[-1, 1].forEach(s => { const l = mesh(new THREE.CylinderGeometry(.018, .018, .74, 10), steel, s * .16, 1.56); l.rotation.z = s * -.48; o.add(l) })
  o.position.set(x, 0, z); return o
}
function klTower(x, z) {
  const o = new THREE.Group(); o.add(mesh(new THREE.CylinderGeometry(.075, .15, 2.9, 32), M(0x565662), 0, 1.45))
  const f = facade(40, 5, .85, { band: true, base: '#2a2a32' })
  o.add(mesh(new THREE.CylinderGeometry(.36, .1, .34, 40), M(0x4c4c58), 0, 3.02), mesh(new THREE.CylinderGeometry(.37, .36, .26, 40), f, 0, 3.32), mesh(new THREE.CylinderGeometry(.2, .33, .14, 40), M(0x4c4c58), 0, 3.52), mesh(new THREE.CylinderGeometry(.1, .16, .2, 24), steel, 0, 3.68), mesh(new THREE.CylinderGeometry(.01, .035, 1.05, 12), steel, 0, 4.28), mesh(new THREE.SphereGeometry(.03, 12, 8), glow(0xff7a5c, 1), 0, 4.82))
  o.position.set(x, 0, z); return o
}
function merdeka(x, z) { // faceted glass tower with its off-centre spire
  const lv = [[.5, 0, 0], [.56, 1.35, .5], [.47, 2.75, 0], [.41, 4.0, .5], [.2, 4.95, 0]], n = 5, v = []
  const P = (i, k) => { const [r, y, o] = lv[i], a = (k + o) / n * Math.PI * 2 + .35; return [r * Math.cos(a), y, r * Math.sin(a)] }
  // antiprism between levels: each ring sits half a step round from the one below
  for (let i = 0; i < lv.length - 1; i++) for (let k = 0; k < n; k++) {
    const up = lv[i][2] === 0 ? [k, k + 1, k] : [k, k + 1, k + 1] // the upper point that sits between k and k+1
    v.push(...P(i, up[0]), ...P(i + 1, up[2]), ...P(i, up[1]))
    v.push(...P(i, up[1]), ...P(i + 1, up[2]), ...P(i + 1, up[2] + 1))
  }
  for (let k = 0; k < n; k++) v.push(...P(4, k), .04, 5.25, 0, ...P(4, k + 1))
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); const uv = []; for (let i = 0; i < v.length; i += 3) uv.push((v[i] - v[i + 2]) * .7, v[i + 1] / 5.2); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals()
  const f = facade(16, 62, .3, { base: '#34343f' }); f.side = THREE.DoubleSide; f.roughness = .22; f.metalness = .55; f.flatShading = true
  const o = new THREE.Group(); o.add(mesh(g, f))
  const e = new THREE.EdgesGeometry(g, 8), ep = e.attributes.position // lit edges, like the real tower at night
  for (let i = 0; i < ep.count; i += 2) { const a = new THREE.Vector3().fromBufferAttribute(ep, i), b = new THREE.Vector3().fromBufferAttribute(ep, i + 1), q = mesh(new THREE.CylinderGeometry(.007, .007, a.distanceTo(b), 5), glow(0xffd9a0, .55)); q.position.copy(a).lerp(b, .5); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); q.castShadow = false; o.add(q) }
  o.add(mesh(new THREE.CylinderGeometry(.006, .045, 1.35, 12), steel, .04, 5.85), mesh(new THREE.SphereGeometry(.03, 12, 8), glow(0xffd9a0, 1), .04, 6.5)); o.position.set(x, 0, z); return o
}
function mbs(x, z) {
  const o = new THREE.Group(), f = facade(16, 46, .5, { base: '#26262d' })
  ;[-1.35, 0, 1.35].forEach((dx, i) => { // two slabs leaning on each other, slightly curved
    ;[0, 1].forEach(b => { const g = new THREE.BoxGeometry(.4, 2.5, .34, 1, 24, 1), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const t = (p.getY(k) + 1.25) / 2.5; p.setX(k, p.getX(k) + (b ? -1 : 1) * .3 * Math.pow(1 - t, 1.7) + (b ? -.19 : .19)) } g.computeVertexNormals(); o.add(mesh(g, f, dx, 1.25, b * .06)) })
  })
  const s = new THREE.Shape(); s.moveTo(-2.35, 0); s.bezierCurveTo(-1.6, .3, 1.7, .34, 2.75, .02); s.bezierCurveTo(1.7, -.3, -1.6, -.3, -2.35, 0)
  const deck = new THREE.ExtrudeGeometry(s, { depth: .13, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 4, curveSegments: 40 }); deck.rotateX(-Math.PI / 2); o.add(mesh(deck, M(0x6d6d7a, { roughness: .4 }), 0, 2.52))
  const strip = mesh(new THREE.BoxGeometry(4.3, .025, .02), glow(0xffcf92, 1), .15, 2.58, .34); o.add(strip)
  for (let i = 0; i < 22; i++) o.add(mesh(new THREE.SphereGeometry(.05 + rand() * .035, 10, 8), M(0x3f6b3a, { emissive: 0x9ae17b, emissiveIntensity: .12 }), -1.9 + i * .195, 2.74, .05))
  o.position.set(x, 0, z); return o
}
function flyer(x, z) {
  const o = new THREE.Group(), r = 1.12, y = 1.42; o.add(mesh(new THREE.TorusGeometry(r, .026, 12, 120), glow(0xb98bff, .85), 0, y), mesh(new THREE.TorusGeometry(r * .93, .012, 8, 120), steel, 0, y), mesh(new THREE.CylinderGeometry(.06, .06, .22, 20).rotateX(Math.PI / 2), steel, 0, y))
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; const s = mesh(new THREE.CylinderGeometry(.0045, .0045, r, 4), M(0x8a8a96), Math.cos(a) * r / 2, y + Math.sin(a) * r / 2); s.rotation.z = a - Math.PI / 2; o.add(s); const c = mesh(new THREE.CapsuleGeometry(.036, .05, 6, 12), glow(0xffd9a0, .9), Math.cos(a) * (r + .075), y + Math.sin(a) * (r + .075)); c.rotation.z = Math.PI / 2; o.add(c) }
  ;[-1, 1].forEach(s => { const l = mesh(new THREE.CylinderGeometry(.02, .035, 1.52, 12), steel, s * .34, .71, .1); l.rotation.z = s * .46; o.add(l) }); o.add(mesh(new THREE.BoxGeometry(1.5, .2, .5), facade(20, 3, .8, { band: true }), 0, .1)); o.position.set(x, 0, z); return o
}
function supertree(x, z, h, tint) {
  const o = new THREE.Group(), ribs = 26, m = glow(tint, .8); o.add(mesh(new THREE.CylinderGeometry(.045, .075, h * .8, 16), M(0x3b2f4a), 0, h * .4))
  for (let i = 0; i < ribs; i++) { const a = i / ribs * Math.PI * 2, q = (r, y) => new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r); o.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([q(.07, h * .45), q(.09, h * .72), q(.2, h * .92), q(.42, h)]), 14, .007, 5), m)) }
  o.add(mesh(new THREE.TorusGeometry(.42, .012, 6, 60).rotateX(Math.PI / 2), m, 0, h)); o.position.set(x, 0, z); return o
}
function lotus(x, z) { const o = new THREE.Group(); for (let i = 0; i < 9; i++) { const t = (i - 4) / 4, g = new THREE.SphereGeometry(.5, 24, 16); g.scale(.2, 1, .16); g.translate(0, .42, 0); const p = mesh(g, M(0xb9bcc8, { roughness: .4 }), 0, .08, .1 - Math.abs(t) * .1); p.rotation.z = -t * 1.05; p.scale.setScalar(.95 - Math.abs(t) * .2); o.add(p) } o.position.set(x, 0, z); return o }
const night = s => { const L = studio(s, { env: .22, key: .9, warm: 2.6, cool: 2.6 }); L.forEach(l => { const c = l.shadow.camera; c.left = c.bottom = -9; c.right = c.top = 9 }); return L }
const city = (build, w, h, span) => async () => {
  const s = new THREE.Scene(), L = night(s); build(s)
  const cam = new THREE.PerspectiveCamera(14, w / h, 1, 100), d = (span / 2) / Math.tan(cam.fov * Math.PI / 360) / (w / h); cam.position.set(0, 1.1, d); const top = span * h / w; cam.lookAt(0, 1.1, 0); cam.setViewOffset(w, h, 0, 0, w, h)
  // horizon at y=0 on the bottom edge
  s.position.y = 1.1 - top / 2
  return shoot(s, cam, w, h, { n: 40, lights: L.slice(0, 1), spread: 2.5, q: .86 })
}
/** Rows of plain towers, lower and dimmer further back */
const filler = (s, xs) => xs.forEach(([x, w, h, z, lit]) => s.add(block(w, h, w * .8, x, z, lit ?? .3)))

/* ── The full stack: interface, API, data ───────────────────── */
function stack() {
  const o = new THREE.Group(), box = (w, h, d, r = .06) => new RoundedBoxGeometry(w, h, d, 5, r)
  const slab = (y, c) => { const g = new THREE.Group(); g.position.y = y; g.add(mesh(box(3, .16, 3, .08), M(c, { roughness: .45 }))); o.add(g); return g }
  const put = (g, w, h, d, x, z, m, y = .08) => { const q = mesh(box(w, h, d, Math.min(.05, h * .48, w * .3)), m, x, y + h / 2, z); g.add(q); return q }
  const dark = M(0x33333c), mid = M(0x4b4b57), pale = M(0xaab2c0), amber = M(0xe88a1c, { roughness: .45 }), lit = glow(0xffb95e, 1)
  // top: an app screen
  const a = slab(1.95, 0x2b2b33); put(a, 2.76, .03, .3, 0, -1.2, mid); [0, 1, 2].forEach(i => a.add(mesh(new THREE.SphereGeometry(.05, 20, 12), [glow(0xff7a6b, .8), glow(0xffc65c, .8), glow(0x7fd96b, .8)][i], -1.22 + i * .16, .13, -1.2)))
  put(a, .62, .03, 2.2, -1.07, .14, dark); [0, 1, 2, 3].forEach(i => put(a, .4, .03, .09, -1.07, -.72 + i * .27, i ? mid : amber, .11))
  put(a, 1.98, .05, .82, .39, -.55, amber); put(a, .9, .03, .1, -.02, -.72, M(0x231503), .13); put(a, .6, .03, .08, -.17, -.52, M(0x231503), .13); put(a, .42, .06, .16, -.26, -.31, pale, .13)
  ;[0, 1, 2].forEach(i => { const x = -.27 + i * .66; put(a, .58, .07, 1.02, x, .55, mid); put(a, .46, .03, .42, x, .32, [pale, dark, pale][i], .15); put(a, .4, .02, .07, x - .03, .68, pale, .15); put(a, .28, .02, .06, x - .09, .82, dark, .15) })
  // middle: services and the wires between them
  const b = slab(0, 0x26262d); const chip = (x, z, w, m) => { put(b, w, .22, w, x, z, dark); put(b, w * .62, .06, w * .62, x, z, m, .3); for (let i = -2; i <= 2; i++) [[i * w / 6, w / 2 + .05, .04, .1], [i * w / 6, -w / 2 - .05, .04, .1], [w / 2 + .05, i * w / 6, .1, .04], [-w / 2 - .05, i * w / 6, .1, .04]].forEach(([dx, dz, sx, sz]) => put(b, sx, .03, sz, x + dx, z + dz, pale)) }
  chip(0, 0, 1.05, lit); chip(-1.02, -.95, .44, pale); chip(1.02, -.95, .44, pale); chip(-1.02, .98, .44, pale); chip(1.02, .98, .44, pale)
  ;[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => { put(b, .035, .02, .42, x * .34, z * .78, lit); put(b, .46, .02, .035, x * .56, z * .98, lit) })
  // bottom: databases
  const c = slab(-1.95, 0x212127); const db = (x, z, n, m) => { for (let i = 0; i < n; i++) { const y = .08 + .15 + i * .32; c.add(mesh(new THREE.CylinderGeometry(.5, .5, .27, 64), i === n - 1 ? m : mid, x, y, z)); const r = mesh(new THREE.TorusGeometry(.502, .014, 8, 72).rotateX(Math.PI / 2), lit, x, y - .02, z); c.add(r) } }
  db(-.75, .2, 3, pale); db(.45, .85, 2, amber); db(.75, -.6, 2, mid)
  // light running down the corners, joining the layers
  ;[[-1.3, 1.3], [1.3, -1.3]].forEach(([x, z]) => { for (let i = 0; i < 12; i++) o.add(mesh(new THREE.CylinderGeometry(.014, .014, .09, 8), glow(0xffb95e, .9), x, -1.8 + i * .15, z)); for (let i = 0; i < 12; i++) o.add(mesh(new THREE.CylinderGeometry(.014, .014, .09, 8), glow(0xffb95e, .9), x, .17 + i * .15, z)) })
  return o
}
/* ── An article becomes a video ─────────────────────────────── */
function article() {
  const o = new THREE.Group(), box = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 5, r), B = (g, w, h, x, y, m, z = .05, d = .03) => g.add(mesh(box(w, h, d, Math.min(.014, h * .4)), m, x, y, z))
  const paper = M(0xb9c0cc, { roughness: .7 }), ink = M(0x50545f), amber = M(0xe88a1c), dark = M(0x26262c, { roughness: .4 }), lit = glow(0xffb95e, 1)
  const p = new THREE.Group(); p.add(mesh(box(1.5, 2, .06, .03), paper)); B(p, 1.2, .16, 0, .74, ink); B(p, .8, .16, -.2, .52, ink); B(p, 1.2, .56, 0, .08, amber); [-.34, -.46, -.58, -.7, -.82].forEach((y, i) => B(p, i === 4 ? .7 : 1.2, .045, i === 4 ? -.25 : 0, y, ink)); p.position.set(-2.05, 0, 0); p.rotation.set(-.08, .5, .06); o.add(p)
  const f = new THREE.Group(); f.add(mesh(box(1.24, 2.3, .16, .075), dark)); f.add(mesh(box(1.1, 2.14, .04, .02), M(0x131318, { roughness: .2 }), 0, 0, .075))
  B(f, 1.02, 1.1, 0, .28, amber, .095, .02); const tri = new THREE.Shape(); tri.moveTo(-.15, .2); tri.lineTo(.21, 0); tri.lineTo(-.15, -.2); f.add(mesh(new THREE.CylinderGeometry(.34, .34, .07, 64).rotateX(Math.PI / 2), M(0xe9eef5), 0, .28, .15), mesh(new THREE.ExtrudeGeometry(tri, { depth: .04, bevelEnabled: true, bevelSize: .02, bevelThickness: .015 }), M(0x231503), 0, .28, .19))
  B(f, .8, .07, -.1, -.46, M(0xb9c0cc), .1); B(f, .55, .07, -.22, -.6, ink, .1); B(f, 1.0, .03, 0, -.82, ink, .1); B(f, .42, .035, -.29, -.82, lit, .11); f.add(mesh(new THREE.SphereGeometry(.045, 20, 14), lit, -.08, -.82, .13)); f.position.set(2.05, 0, 0); f.rotation.set(-.08, -.5, -.05); o.add(f)
  // the AI key in the middle, with a run of light going in and out
  const k = cap(icons.spark, 'amber'); k.rotation.set(.95, -.25, .12); k.scale.setScalar(1.15); k.position.set(0, 0, .3); o.add(k)
  const dots = (x0, x1, lift) => { for (let i = 0; i < 6; i++) { const t = i / 5, x = x0 + (x1 - x0) * t; o.add(mesh(new THREE.SphereGeometry(.028 + .014 * (x0 < 0 ? t : 1 - t), 14, 10), lit, x, Math.sin(t * Math.PI) * lift, .15)) } }; dots(-1.2, -.76, 0); dots(.76, 1.3, 0)
  return o
}
const still = (o, w, h, half, pos, o2 = {}) => async () => { const s = new THREE.Scene(), L = studio(s, { env: .26, key: 1.6, warm: 2.6, cool: 2, ...o2 }); s.add(o()); const cam = new THREE.OrthographicCamera(-half, half, half * h / w, -half * h / w, .1, 60); cam.position.set(...pos); cam.lookAt(0, 0, 0); return shoot(s, cam, w, h, { n: 40, lights: L.slice(0, 1) }) }
export default {
  'city-kl': city(s => { filler(s, [[-4.6, .7, 1.5, -1.2], [-3.75, .6, 2.1, -1.6], [-2.6, .75, 1.7, -1.4], [-1.55, .55, 2.5, -2], [2.35, .7, 1.9, -1.5], [3.35, .6, 1.35, -1], [4.2, .8, .9, -.6], [5, .7, .55, -.4], [-5.35, .6, .8, -.6], [-.55, .5, 1.15, .8, .4], [1.05, .55, .85, .9, .4], [-3.1, .6, .9, .6, .4], [2.9, .6, .75, .7, .4], [-4.2, .6, .7, .5, .4]]); s.add(merdeka(-2.15, -.4), klcc(.35, 0), klTower(3.05, -.3)) }, 960, 563, 11.6),
  'city-sg': city(s => { filler(s, [[-5.1, .6, .6, -.4], [-4.5, .6, 1.2, -1], [-3.75, .65, 1.9, -1.4], [-3, .55, 2.5, -1.8], [-2.3, .7, 2.1, -1.5], [-1.6, .5, 1.5, -1.2]]); s.add(mbs(.55, 0), lotus(-1.95, .9), flyer(4.35, -.2), supertree(2.95, .9, 1.15, 0xb27bff), supertree(-3.2, .9, .95, 0xffb95e), supertree(3.45, .5, .8, 0xffb95e)) }, 960, 448, 11.6),
  'stack': still(stack, 900, 1130, 2.32, [6, 5.2, 6], { warm: .9, cool: 2.4, key: 1.9 }),
  'article-to-video': still(article, 1400, 640, 3.15, [0, .4, 8])
}
