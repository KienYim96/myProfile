<template>
  <section id="skills" class="section" aria-label="Skills">
    <DecorShapes variant="skills" />
    <span class="ghost-num" aria-hidden="true" data-ghost>02</span>
    <div class="container-fluid">
      <div class="section-head">
        <p class="text-eyebrow" data-reveal>02 · Skills</p>
        <SplitText class="text-display" data-section-heading text="The stack" />
      </div>

      <!-- "The stack", literally: interface, services, data -->
      <div class="stack-art" aria-hidden="true" data-reveal>
        <img :src="asset('/graphics/stack.webp')" data-depth="10" width="900" height="1130" alt="" loading="lazy" decoding="async" />
      </div>

      <div class="skill-grid" data-reveal-group @mousemove="spot" @mouseleave="unspot">
        <div v-for="group in skillGroups" :key="group.label" class="skill-cat" :class="{ 'skill-cat--wide': group.wide }" data-reveal-item>
          <p class="cat-label">
            <span>{{ group.label }}</span>
            <span class="cat-count">{{ String(group.items.length).padStart(2, '0') }}</span>
          </p>
          <ul>
            <li v-for="skill in group.items" :key="skill.name">
              <Icon v-if="skill.icon" :name="skill.icon" class="tech-ic" aria-hidden="true" />{{ skill.name }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { skillGroups } from '~/data/profile'

const asset = usePublicAsset()

// Spotlight position, scoped to the grid so only its subtree restyles on move
const spot = (e: MouseEvent) => {
  const el = e.currentTarget as HTMLElement
  el.style.setProperty('--mx', `${e.clientX}px`)
  el.style.setProperty('--my', `${e.clientY}px`)
}
const unspot = (e: MouseEvent) => {
  const el = e.currentTarget as HTMLElement
  el.style.removeProperty('--mx')
  el.style.removeProperty('--my')
}
</script>

<style scoped>
#skills {
  height: 100vh;
  overflow: hidden;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
#skills .container-fluid { width: 100%; }
#skills .section-head { margin-bottom: 1.5rem; }
#skills .section-head .text-display { font-size: clamp(2rem, 5vw, 3.5rem); }

/* Zero-height row, so the art stands on the grid's top edge without pushing it down */
.stack-art {
  position: relative;
  height: 0;
}
.stack-art img {
  position: absolute;
  right: 2%;
  bottom: -18px;
  height: calc(50vh - 200px);
  width: auto;
  max-width: none;
}

/* Tall windows have room to sit lower, which leaves more height for the art */
@media (min-width: 48em) and (min-height: 51.25em) {
  #skills { padding-bottom: 0; }
  .stack-art img { height: calc(50vh - 140px); }
}
/* Short laptop windows: tighter rows, so the heading clears the logo */
@media (min-width: 61.3125em) and (max-height: 43.75em) {
  #skills { padding: 56px 0 0; }
  #skills .section-head { margin-bottom: 0.9rem; }
  #skills .section-head .text-eyebrow { margin-bottom: 10px; }
  #skills .section-head .text-display { font-size: 2.5rem; }
  .skill-cat { padding: 12px 22px; }
  .skill-cat li { padding: 3px 0; }
  .stack-art img { height: 118px; }
}
/* Three columns make the grid taller */
@media (min-width: 48em) and (max-width: 61.25em) {
  .stack-art img { height: calc(50vh - 270px); }
}

.skill-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  /* Cursor spotlight lights up the 1px grid lines (viewport-fixed gradient follows --mx/--my, set on the grid itself) */
  background:
    radial-gradient(280px circle at var(--mx, -999px) var(--my, -999px), rgba(244,169,73,0.55), transparent 70%) fixed,
    rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.06);
}
.skill-cat {
  padding: 18px 22px;
  background:
    radial-gradient(360px circle at var(--mx, -999px) var(--my, -999px), rgba(244,169,73,0.07), transparent 70%) fixed,
    var(--c-bg);
}
.cat-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--c-accent);
  margin-bottom: 10px;
}
.skill-cat ul { list-style: none; margin: 0; padding: 0; }
.skill-cat li {
  padding: 5px 0;
  font-size: 0.85rem;
  color: var(--c-secondary);
  border-bottom: 1px solid rgba(255,255,255,0.04);
  transition: color 0.2s ease, padding-left 0.2s ease;
}
.skill-cat li:last-child { border-bottom: none; }
.skill-cat--wide { grid-column: span 3; }
.skill-cat--wide ul {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  column-gap: 44px; /* two cell paddings, so columns line up with the groups above */
}
.skill-cat--wide li:nth-last-child(-n + 3) { border-bottom: none; }
.skill-cat li:hover {
  color: var(--c-accent);
  padding-left: 6px;
}
.tech-ic {
  display: inline-block;
  width: 16px;
  height: 16px;
  margin-right: 9px;
  vertical-align: -2px;
  color: var(--c-secondary);
  opacity: 0.75;
  transition: opacity 0.2s ease;
}
.skill-cat li:hover .tech-ic { opacity: 1; color: var(--c-accent); }
.cat-label {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.cat-count { color: var(--c-muted); letter-spacing: 0.1em; }

@media (max-width: 61.25em) {
  .skill-grid { grid-template-columns: repeat(3, 1fr); }
  /* The group before the wide one fills the rest of its row */
  .skill-cat:has(+ .skill-cat--wide) { grid-column: span 2; }
  .skill-cat:has(+ .skill-cat--wide) ul {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    column-gap: 44px;
  }
}

@media (max-width: 47.9375em) {
  .skill-grid { grid-template-columns: 1fr; }
  .skill-cat--wide,
  .skill-cat:has(+ .skill-cat--wide) { grid-column: auto; }
  .skill-cat--wide ul,
  .skill-cat:has(+ .skill-cat--wide) ul { display: block; }
  .skill-cat--wide li:not(:last-child) { border-bottom: 1px solid rgba(255,255,255,0.04); }
}

/* Same query as PHONE_LAYOUT: outside it the section is one fixed screen */
@media print, (max-width: 47.9375em), (max-height: 37.5em), (max-width: 61.25em) and (max-height: 56.1875em) {
  #skills {
    height: auto;
    min-height: 100svh;
    overflow: visible;
    scroll-snap-align: none;
    scroll-snap-stop: unset;
    display: block;
    padding: clamp(80px, 12vh, 140px) 0;
  }
  .stack-art img { height: 180px; }
}
@media (max-width: 47.9375em) {
  .stack-art { height: auto; margin: 0.5rem 0 1.75rem; }
  .stack-art img { position: static; height: auto; width: min(70%, 280px); margin: 0 auto; }
}
</style>
