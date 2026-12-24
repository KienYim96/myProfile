<template>
  <section id="projects" class="section-horizontal" aria-label="Work experience">
    <DecorShapes variant="projects" />
    <!-- Heading sits as absolute overlay — does not scroll with cards -->
    <div class="container-fluid h-head">
      <p class="text-eyebrow" data-reveal>04 · Experience</p>
      <SplitText class="text-display" data-section-heading text="Selected work" />
      <div class="h-nav">
        <button type="button" class="h-btn" aria-label="Previous role" :disabled="index === 0" @click="goTo(index - 1, true)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        </button>
        <p class="h-count" aria-live="polite">
          <span class="sr-only">Role </span>{{ pad(index + 1) }} <span aria-hidden="true">/</span><span class="sr-only">of</span> {{ pad(roles.length) }}
        </p>
        <button type="button" class="h-btn" aria-label="Next role" :disabled="index === roles.length - 1" @click="goTo(index + 1, true)">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
        <div class="h-dots">
          <button
            v-for="(role, i) in roles"
            :key="role.org"
            type="button"
            class="h-dot"
            :class="{ active: i === index }"
            :aria-label="role.org"
            :aria-current="i === index ? 'true' : undefined"
            @click="goTo(i, true)"
          />
        </div>
      </div>
    </div>

    <!-- Inner scroller: the heading/nav overlay stays put while cards scroll -->
    <div class="h-scroller">
      <div class="timeline horizontal-track" data-reveal-group>
        <article v-for="(role, i) in roles" :key="role.org" class="role" tabindex="-1" data-reveal-item>
          <div class="role-main">
            <img
              v-if="role.logo"
              class="role-logo"
              :class="{ 'role-logo--color': role.logoKeepColor, 'role-logo--square': role.logoSquare }"
              :src="asset(role.logo)"
              :alt="role.org"
              loading="lazy"
            />
            <p class="role-period">{{ role.period }}</p>
            <h3 class="role-org">{{ role.org }}</h3>
            <p class="role-title">{{ role.title }}</p>
            <p class="role-body"><RichText :text="role.body" /></p>
            <ul class="role-stack" aria-label="Stack">
              <li v-for="tech in role.stack" :key="tech" class="chip chip--mono">{{ tech }}</li>
            </ul>
            <a v-if="role.link" class="arrow-link role-link" :href="asset(role.link.href)">
              {{ role.link.label }}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>

          <aside class="role-side">
            <span class="role-ghost" aria-hidden="true">{{ pad(i + 1) }}</span>
            <KeyCap :name="role.art" class="role-cap" :depth="18" :phase="i / roles.length" aria-hidden="true" />
            <template v-if="clientsIn(role.body).length">
              <p class="role-side-label">Clients &amp; products</p>
              <ul class="role-clients">
                <li v-for="c in clientsIn(role.body)" :key="c" class="chip">{{ c }}</li>
              </ul>
            </template>
          </aside>
        </article>
      </div>
    </div>

    <div class="h-progress" aria-hidden="true">
      <span :style="{ transform: `scaleX(${(index + 1) / roles.length})` }" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { clientsIn, roles } from '~/data/profile'

const { cardIndex: index, goToCard: goTo } = useFullpageState()
const asset = usePublicAsset()
const pad = (n: number) => String(n).padStart(2, '0')
</script>

<style scoped>
#projects {
  height: 100vh;
  overflow: hidden;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  position: relative;
}

/* Horizontal track; useFullpage animates scrollLeft and snaps native swipes */
.h-scroller {
  height: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.h-scroller::-webkit-scrollbar { display: none; }

.timeline { display: flex; flex-direction: column; }
.role {
  padding: 38px 0;
  border-top: 1px solid rgba(255,255,255,0.08);
  transition: padding-left 0.4s ease, border-top-color 0.4s ease;
}
.role:last-child { border-bottom: 1px solid rgba(255,255,255,0.08); }
.role:hover {
  padding-left: 24px;
  border-top-color: var(--c-accent);
}
.role-logo {
  display: block;
  height: 36px;
  width: auto;
  max-width: 180px;
  object-fit: contain;
  object-position: left;
  margin-bottom: 16px;
  opacity: 0.9;
  filter: brightness(0) invert(1);
  image-rendering: -webkit-optimize-contrast;
  image-rendering: crisp-edges;
}
/* Logo keeps original colours, no filter */
.role-logo--color {
  filter: none;
  opacity: 1;
}
/* Square logos need centered fit */
.role-logo--square {
  height: 32px;
  width: 32px;
  object-position: center;
}
.role-period {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--c-accent);
  margin-bottom: 12px;
}
.role-org {
  font-family: 'Source Sans Pro', sans-serif;
  font-size: clamp(1.6rem, 3vw, 2.4rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin: 0 0 4px;
  color: var(--c-text);
}
.role-title {
  font-size: 1rem;
  color: var(--c-muted);
  margin: 0 0 16px;
  font-style: italic;
}
.role-body {
  font-size: 1rem;
  line-height: 1.65;
  color: rgba(220,220,232,0.82);
  max-width: 780px;
  margin: 0 0 14px;
}
.role-main .role-body { margin-bottom: 22px; }
.role-body strong { color: var(--c-text); font-weight: 600; }
.role-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.role-link { margin-top: 20px; }

/* ── Side column: industry key, giant index, client chips ─────────────────── */
.role-side {
  position: relative;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.role-ghost {
  position: absolute;
  top: 50%;
  right: 0;
  transform: translateY(-58%);
  font-family: 'Source Sans Pro', sans-serif;
  font-weight: 900;
  font-size: clamp(10rem, 22vw, 22rem);
  line-height: 1;
  letter-spacing: -0.06em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(244, 169, 73, 0.22);
  pointer-events: none;
  user-select: none;
}
.role-cap {
  position: relative;
  width: min(100%, 34vh, 320px);
  margin: 0 0 clamp(8px, 2vh, 22px) -6%;
}
.role-side-label {
  position: relative;
  margin: 0 0 16px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--c-accent);
}
.role-clients {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Section progress through the cards */
.h-progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: rgba(255, 255, 255, 0.06);
  z-index: 10;
}
.h-progress span {
  display: block;
  height: 100%;
  background: var(--c-accent);
  transform-origin: left;
  transition: transform 1s cubic-bezier(0.88, 0, 0.265, 1);
}

/* ============ HORIZONTAL SCROLL — Experience section ============ */
.section-horizontal {
  height: 100vh;
  padding: 0;
  overflow: hidden;
  position: relative;
}
.h-head {
  position: absolute;
  top: clamp(40px, 8vh, 80px);
  left: 0;
  right: 0;
  z-index: 10;
  pointer-events: none;
  padding: 0 clamp(24px, 5vw, 64px);
  margin-bottom: 0;
}
.h-head .text-display { margin: 0; }
.h-nav {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 24px;
  pointer-events: auto;
}
.h-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.12);
  background: rgba(255,255,255,0.03);
  color: var(--c-accent);
  cursor: pointer;
  transition: border-color 0.25s ease, background 0.25s ease, opacity 0.25s ease;
}
.h-btn:hover:not(:disabled) {
  border-color: rgba(244,169,73,0.5);
  background: rgba(244,169,73,0.08);
}
.h-btn:disabled { opacity: 0.3; cursor: default; }
.h-count {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  color: var(--c-accent);
  margin: 0;
  min-width: 6.5ch;
  text-align: center;
}
.h-dots { display: flex; gap: 8px; margin-left: 10px; }
.h-dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: rgba(255,255,255,0.2);
  cursor: pointer;
  transition: width 0.3s ease, background 0.3s ease;
}
.h-dot:hover { background: rgba(255,255,255,0.45); }
.h-dot.active { width: 22px; background: var(--c-accent); }
.role:focus { outline: none; }

.timeline.horizontal-track {
  display: flex;
  flex-direction: row;
  gap: 0;
  padding: 0;
  width: 100%;
  height: 100%;
}

.timeline.horizontal-track .role {
  /* as wide as the scroller, which useFullpage steps by; 100vw would include the scrollbar */
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
  /* horizontal padding aligns cards with the .container-fluid heading */
  padding: clamp(150px, 24vh, 220px) max(calc((100% - 77.5rem) / 2 + clamp(24px, 5vw, 64px)), clamp(24px, 5vw, 64px)) clamp(60px, 8vh, 100px);
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  gap: clamp(40px, 6vw, 100px);
  align-items: center;
  background: transparent;
  border: none;
  border-left: 1px solid rgba(255,255,255,0.06);
  border-radius: 0;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  transition: border-color 0.3s ease;
}
.timeline.horizontal-track .role:first-child { border-left: none; }

.timeline.horizontal-track .role-body {
  max-width: 680px;
}

/* Short laptop windows: keep the heading clear of the site's logo, and the arrows of the card's */
@media (min-width: 48em) and (max-height: 43.75em) {
  .h-head { top: 56px; }
  .h-head .text-display { font-size: 2.5rem; }
  .h-nav { margin-top: 14px; }
}

@media print, (max-width: 47.9375em), (max-height: 37.5em), (max-width: 61.25em) and (max-height: 56.1875em) {
  .role:hover { padding-left: 0; }

  /* Horizontal section → vertical stack on mobile */
  .section-horizontal {
    height: auto !important;
    overflow: visible !important;
    scroll-snap-align: none;
    padding: clamp(80px, 14vh, 180px) 0;
  }
  #projects {
    height: auto !important;
    overflow: visible !important;
    scroll-snap-align: none;
  }
  .h-scroller {
    height: auto;
    overflow: visible;
    scroll-snap-type: none;
  }
  .timeline.horizontal-track {
    flex-direction: column;
    width: 100%;
    max-width: 77.5rem; /* centred like .container-fluid, clear of the side icons */
    margin: 0 auto;
    padding: 0 clamp(24px, 5vw, 64px);
    gap: 0;
  }
  .timeline.horizontal-track .role {
    flex: 1 1 auto;
    width: 100%;
    height: auto;
    background: transparent;
    border: none;
    border-top: 1px solid rgba(255,255,255,0.08);
    border-radius: 0;
    position: relative;
    padding: 30px 0;
    scroll-snap-align: none;
  }
  .timeline.horizontal-track .role:last-child {
    margin-right: 0;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }
  .h-nav { display: none; }
  .h-progress { display: none; }
  .timeline.horizontal-track .role { display: block; }
  .role-ghost { display: none; }
  .role-side { margin-top: 22px; position: static; }
  .role-cap { position: absolute; top: 14px; right: -10px; width: 118px; margin: 0; }
  .role-side-label { margin-bottom: 12px; }
  .h-head { position: static; padding: 0 clamp(24px, 5vw, 64px); margin-bottom: 2rem; }
}
</style>
