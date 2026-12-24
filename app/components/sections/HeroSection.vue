<template>
  <section id="home" class="hero" aria-label="Home">
    <DecorShapes variant="hero" />
    <div class="hero-row container-fluid">
      <!-- Left: text content -->
      <div class="hero-cont">
        <p class="text-eyebrow availability">
          <span class="avail-dot"></span>
          {{ profile.availability }}
        </p>

        <SplitText tag="h1" class="text-hero hero-name enter" style="--in: 0.15s" :text="profile.name" />

        <p class="hero-sub enter" style="--in: 0.65s">
          {{ profile.role }}<span class="accent">.</span>
        </p>

        <p class="hero-tag enter" style="--in: 0.85s">{{ fill(profile.tagline) }}</p>

        <div class="hero-cta enter" style="--in: 1.05s">
          <a v-magnetic href="#projects" class="btn-primary">View work</a>
          <a v-magnetic href="#contact" class="btn-ghost">Get in touch</a>
        </div>
      </div>

      <!-- Right: code graphic -->
      <div class="hero-graphic" aria-hidden="true">
        <div class="code-stage">
        <div class="code-window">
          <div class="code-window-bar">
            <span class="win-dot win-red"></span>
            <span class="win-dot win-yellow"></span>
            <span class="win-dot win-green"></span>
          </div>
          <pre class="code-block"><code><span v-for="(line, i) in codeLines" :key="i" class="code-line" :style="{ '--in': `${0.7 + i * 0.07}s` }"><span v-for="(tok, j) in line" :key="j" :class="tok[0]">{{ tok[1] }}</span><span v-if="i === codeLines.length - 1" class="code-cursor" /></span></code></pre>
        </div>
        <!-- The logo's three letters as keys -->
        <div class="caps enter" style="--in: 0.9s">
          <KeyCap name="cap-y" :depth="16" :seconds="9" eager />
          <KeyCap name="cap-c" :depth="28" :seconds="7.5" :phase="0.4" eager />
          <KeyCap name="cap-k" :depth="20" :seconds="8.5" :phase="0.7" eager />
        </div>
        </div>
      </div>
    </div>

    <!-- Client marquee: two identical groups, the second hidden from AT, loop seamlessly -->
    <div class="marquee enter" style="--in: 1.3s">
      <p class="marquee-label">Clients &amp; products</p>
      <div class="marquee-viewport">
        <div class="marquee-track">
          <ul v-for="copy in 2" :key="copy" class="marquee-group" :aria-hidden="copy === 2 ? 'true' : undefined">
            <li v-for="c in clients" :key="c">{{ c }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { clients, fill, profile, yearsOfExperience } from '~/data/profile'

// Code window content as [tokenClass, text] lines — typed in line by line on load
type Tok = [string, string]
const str = (v: string): Tok => ['cs', `'${v}'`]
const p = (t: string): Tok => ['cp', t]
const list = (items: string[]): Tok[] => items.flatMap((v, i) => (i ? [p(', '), str(v)] : [str(v)]))

const codeLines: Tok[][] = [
  [['ct', 'const'], ['', ' '], ['cv', 'developer'], ['', ' '], ['co', '='], ['', ' {']],
  [['', '  '], ['ck', 'name'], ['co', ': '], str(profile.name), p(',')],
  [['', '  '], ['ck', 'role'], ['co', ': '], str(profile.role), p(',')],
  [['', '  '], ['ck', 'stack'], ['co', ': '], ['', '[']],
  [['', '    '], ...list(profile.stack.slice(0, 2)), p(',')],
  [['', '    '], ...list(profile.stack.slice(2))],
  [['', '  ]'], p(',')],
  [['', '  '], ['ck', 'experience'], ['co', ': '], ['cn', String(yearsOfExperience())], p(', '), ['cc', '// years']],
  [['', '  '], ['ck', 'projects'], ['co', ': '], ['cn', String(profile.projectCount)], p(',')],
  [['', '  '], ['ck', 'locations'], ['co', ': '], ['', '['], ...list(profile.locations), ['', ']'], p(',')],
  [['', '  '], ['ck', 'open'], ['co', ': '], ['cn', 'true']],
  [['', '}'], p(';')],
  [],
  [['ct', 'async function'], ['', ' '], ['cv', 'build'], ['', '('], ['ck', 'idea'], ['', ') {']],
  [['', '  '], ['ct', 'const'], ['', ' '], ['cv', 'result'], ['', ' '], ['co', '='], ['', ' '], ['ct', 'await'], ['', ' ship(idea)'], p(';')],
  [['', '  '], ['ct', 'return'], ['', ' result'], p(';')],
  [['', '}']]
]
</script>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  padding: 12vh 0 6vh;
}

/* Two-column hero row */
.hero-row {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4rem;
  width: 100%;
}
@media (max-width: 47.9375em) {
  .hero-row { flex-direction: column-reverse; gap: 2rem; }
  .hero-graphic { padding-right: 0; max-width: 100%; }
  .code-window { max-width: 100%; font-size: 0.7rem; }
  .hero-cont { flex: none; width: 100%; max-width: 100%; }
}

.hero-cont {
  flex: 0 0 50%;
  max-width: 34.375rem;
}

.hero-graphic {
  flex: 1 1 50%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-right: clamp(0px, 4vw, 60px);
}

/* Code window with the Y, C and K keys along its lower edge */
.code-stage {
  position: relative;
  width: 100%;
  max-width: 460px;
  margin-bottom: 9vh;
}
.caps {
  --cap: min(33%, 20vh); /* three keys, so never wider than the row */
  position: absolute;
  left: -16%;
  right: -12%;
  top: 100%;
  margin-top: max(-6.5vh, -58px); /* overlap the window's edge, not its last line of code */
  display: flex;
  justify-content: space-between;
}
.caps .cap { flex: none; width: var(--cap); }
.caps .cap:nth-child(2) { margin-top: 4vh; }
.caps .cap:nth-child(3) { margin-top: -2vh; }

/* Code window graphic */
.code-window {
  width: 100%;
  max-width: 460px;
  background: #0d0d0f;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04);
  position: relative;
  animation: codeFloat 6s ease-in-out infinite;
}
@keyframes codeFloat {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-12px); }
}

.code-window-bar {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 12px 16px;
  background: rgba(255,255,255,0.03);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.win-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
}
.win-red    { background: #ff5f57; }
.win-yellow { background: #febc2e; }
.win-green  { background: #28c840; }

.code-block {
  margin: 0;
  padding: 24px 28px 28px;
  font-family: 'JetBrains Mono', monospace;
  font-size: clamp(0.72rem, 1.1vw, 0.85rem);
  line-height: 1.75;
  color: var(--c-secondary);
  overflow-x: auto;
  white-space: pre;
  tab-size: 2;
}
.code-block code { display: block; }

/* Syntax token colours */
.ct { color: #c792ea; }  /* keyword / const / async */
.cv { color: #82aaff; }  /* variable name / function name */
.co { color: #89ddff; }  /* operator */
.ck { color: #f07178; }  /* object key */
.cs { color: #c3e88d; }  /* string */
.cn { color: #f78c6c; }  /* number / boolean */
.cp { color: #89ddff; }  /* punctuation */
.cc { color: #546e7a; font-style: italic; }  /* comment */

/* Blinking cursor */
.code-line {
  display: block;
  min-height: 1.75em;
}
.code-cursor {
  display: inline-block;
  width: 8px;
  height: 1.1em;
  margin-left: 4px;
  vertical-align: -0.2em;
  background: var(--c-accent);
  border-radius: 1px;
  opacity: 0.85;
  animation: blink 1.1s step-end infinite;
}
@keyframes blink {
  0%, 100% { opacity: 0.85; }
  50%       { opacity: 0; }
}
.availability {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 36px;
  color: #9ae17b;
}
.availability::before { content: none; }
.avail-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 0 2px rgba(74,222,128,0.25);
  animation: avail 2.2s ease-in-out infinite;
}
@keyframes avail {
  0%, 100% { box-shadow: 0 0 0 2px rgba(74,222,128,0.25); }
  50%       { box-shadow: 0 0 0 6px rgba(74,222,128,0.04); }
}

.hero-name { margin: 0 0 0.2em; }

.hero-sub {
  font-family: 'Source Sans Pro', sans-serif;
  font-size: clamp(1.4rem, 4vw, 2.6rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--c-secondary);
  margin: 0 0 1.5rem;
}
.accent { color: var(--c-accent); }

.hero-tag {
  font-size: clamp(1rem, 1.4vw, 1.15rem);
  line-height: 1.65;
  max-width: 35rem;
  color: rgba(220,220,232,0.78);
  margin: 0 0 2.5rem;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.btn-primary, .btn-ghost {
  display: inline-flex;
  align-items: center;
  padding: 14px 28px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none;
  letter-spacing: 0.02em;
  transition: all 0.25s ease;
}
.btn-primary {
  background: var(--c-accent);
  color: var(--c-bg);
}
.btn-primary:hover {
  background: var(--c-accent-hover);
  transform: translateY(-2px);
}
.btn-ghost {
  background: rgba(255,255,255,0.04);
  color: var(--c-text);
  border: 1px solid rgba(255,255,255,0.1);
}
.btn-ghost:hover {
  border-color: rgba(244,169,73,0.4);
  background: rgba(244,169,73,0.05);
  transform: translateY(-2px);
}

.hero-name :deep(.word-wrap:last-child .word) {
  color: transparent;
  -webkit-text-stroke: 2px var(--c-text);
}
.hero-name :deep(.word-wrap:last-child .letter:hover) {
  color: var(--c-accent);
  -webkit-text-stroke-color: var(--c-accent);
}

/* Entrance. In CSS, so it starts with the first paint: a script would come later and hide
   text that is already being read */
@media screen and (prefers-reduced-motion: no-preference) {
  .enter { animation: enter 0.9s cubic-bezier(0.16, 1, 0.3, 1) var(--in) backwards; }
  .code-line { animation: type-in 0.32s ease-out var(--in) backwards; }
}
@keyframes enter {
  from { opacity: 0; transform: translateY(28px); }
}
@keyframes type-in {
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0); }
}

/* ── Client marquee ─────────────────────────────────────────── */
.marquee {
  position: absolute;
  left: 0;
  right: 0;
  bottom: clamp(20px, 4vh, 40px);
  display: flex;
  align-items: center;
  gap: 28px;
  padding: 0 0 0 max(calc((100vw - 77.5rem) / 2 + clamp(24px, 5vw, 64px)), clamp(24px, 5vw, 64px)); /* align with .container-fluid content */
  z-index: 2;
}
.marquee-label {
  flex: none;
  margin: 0;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--c-accent);
}
.marquee-viewport {
  flex: 1;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 48s linear infinite;
}
.marquee:hover .marquee-track { animation-play-state: paused; }
.marquee-group {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}
.marquee-group li {
  display: flex;
  align-items: center;
  white-space: nowrap;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: rgba(240, 248, 255, 0.45);
  transition: color 0.3s ease;
}
.marquee-group li:hover { color: var(--c-text); }
.marquee-group li::after {
  content: '✦';
  margin: 0 26px;
  font-size: 0.6rem;
  color: var(--c-accent);
  opacity: 0.7;
}
@keyframes marquee {
  to { transform: translateX(-50%); }
}

/* Vertical snap section */
.hero {
  height: 100vh;
  overflow: hidden;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* Little room beside the window: keep the keys inside the screen */
@media (max-width: 68.75em) {
  .caps { left: -10%; right: -4%; }
}

/* Short laptop windows: scale with the height so the buttons stay clear of the client strip */
@media (min-width: 48em) and (max-height: 51.1875em) {
  .hero { padding: 60px 0 84px; }
  .availability { margin-bottom: 3vh; }
  .hero-name { font-size: clamp(3.5rem, min(11vw, 16.5vh), 9.5rem); }
  .hero-sub { font-size: clamp(1.4rem, min(4vw, 5.5vh), 2.6rem); margin-bottom: 2vh; }
  .hero-tag { margin-bottom: 3.5vh; }
}
@media (min-width: 48em) and (max-height: 43.75em) {
  .code-block { font-size: 0.7rem; line-height: 1.5; padding: 14px 24px 18px; }
  .code-line { min-height: 1.5em; }
}

@media print, (max-width: 47.9375em), (max-height: 37.5em), (max-width: 61.25em) and (max-height: 56.1875em) {
  /* Disable section snap on mobile — janky with dynamic browser chrome */
  .hero {
    height: auto;
    min-height: 100svh;
    overflow: visible;
    scroll-snap-align: none;
    scroll-snap-stop: unset;
    display: block;
    padding: clamp(80px, 12vh, 140px) 0;
  }

  .marquee {
    position: static;
    margin-top: 3rem;
    padding: 0 clamp(24px, 5vw, 64px);
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  .marquee-viewport { width: 100%; }

  /* No room for the code window: keep only the three keys, in the flow under the buttons */
  .code-window { display: none; }
  .hero-graphic { display: block; flex: none; width: 100%; max-width: 420px; padding: 0; margin-top: 2rem; }
  .code-stage { max-width: none; margin: 0; }
  .caps { --cap: 34%; position: relative; inset: auto; margin: 0 -2%; }
  .caps .cap:nth-child(2) { margin-top: 14px; }
  .caps .cap:nth-child(3) { margin-top: -10px; }
  .hero { min-height: 100svh; padding: 12vh 0 6vh; }
  .hero-row { flex-direction: column; gap: 0; }
  .hero-cont { width: 100%; max-width: 100%; }
}
</style>
