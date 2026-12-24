// Renders the site's 3D artwork (three.js, headless Chromium) into public/graphics.
//   node scripts/graphics/render.mjs caps.js            every keycap
//   node scripts/graphics/render.mjs scenes.js city-kl  one picture, by name
// Needs a Chromium: set CHROME=/path/to/chrome, or have Playwright's headless shell installed.
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '../..')
const three = fs.realpathSync(path.join(root, 'node_modules/three'))
const out = path.join(root, 'public/graphics')
const [mod = 'caps.js', only = ''] = process.argv.slice(2)

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME
  const cache = path.join(os.homedir(), 'Library/Caches/ms-playwright')
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name)
      if (e.isDirectory()) { const hit = walk(p); if (hit) return hit } else if (e.name === 'chrome-headless-shell') return p
    }
  }
  const dirs = fs.existsSync(cache) ? fs.readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell')) : []
  for (const d of dirs) { const hit = walk(path.join(cache, d)); if (hit) return hit }
  throw new Error('No Chromium found. Set CHROME=/path/to/chrome')
}

const PAGE = `<!doctype html>
<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@900&family=JetBrains+Mono:wght@700&display=block">
<script type=importmap>{"imports":{"three":"/three/build/three.module.js"}}</script>
<p style="font:900 20px 'Source Sans Pro'">a</p><p style="font:700 20px 'JetBrains Mono'">b</p>`
const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0]
  if (url === '/') { res.setHeader('content-type', 'text/html'); return res.end(PAGE) }
  const base = url.startsWith('/three/') ? three : here
  const file = path.normalize(path.join(base, url.replace(/^\/three/, '')))
  if (!file.startsWith(base) || !fs.existsSync(file)) { res.statusCode = 404; return res.end() }
  res.setHeader('content-type', 'text/javascript')
  fs.createReadStream(file).pipe(res)
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const site = `http://127.0.0.1:${server.address().port}`

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'graphics-'))
const chrome = spawn(findChrome(), ['--headless', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--use-angle=metal', '--ignore-gpu-blocklist', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] })
const quit = async (code) => {
  const closed = new Promise((r) => chrome.once('exit', r))
  chrome.kill()
  await closed
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 })
  process.exit(code)
}
const debug = await new Promise((resolve) => chrome.stderr.on('data', (d) => { const m = /ws:\/\/([^/]+)/.exec(d); if (m) resolve(m[1]) }))

const tab = await (await fetch(`http://${debug}/json/new?about:blank`, { method: 'PUT' })).json()
const ws = new WebSocket(tab.webSocketDebuggerUrl)
await new Promise((r) => { ws.onopen = r })
let id = 0
const waiting = new Map()
ws.onmessage = (e) => { const d = JSON.parse(e.data); waiting.get(d.id)?.(d); waiting.delete(d.id) }
const send = (method, params = {}) => new Promise((r) => { waiting.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })
const run = async (body) => {
  const { result } = await send('Runtime.evaluate', { expression: `(async()=>{${body}})()`, awaitPromise: true, returnByValue: true })
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? 'page error')
  return result.result.value
}

try {
  await send('Page.enable')
  await send('Page.navigate', { url: `${site}/` })
  await new Promise((r) => setTimeout(r, 1500))
  await run(`await document.fonts.ready; window.jobs = (await import('/${mod}')).default`)
  fs.mkdirSync(out, { recursive: true })
  const all = await run('return Object.keys(jobs)')
  const names = all.filter((n) => n.includes(only))
  if (!names.length) throw new Error(`No picture matches "${only}". ${mod} has: ${all.join(', ')}`)
  for (const name of names) {
    const url = await run(`return jobs[${JSON.stringify(name)}]()`)
    fs.writeFileSync(path.join(out, `${name}.webp`), Buffer.from(url.split(',')[1], 'base64'))
    console.log(name)
  }
  await quit(0)
} catch (e) {
  console.error(e.message)
  await quit(1)
}
