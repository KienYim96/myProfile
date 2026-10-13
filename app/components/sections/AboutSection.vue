<template>
  <section id="about" class="section">
    <DecorShapes variant="about" />
    <span class="ghost-num" aria-hidden="true" data-ghost>01</span>
    <div class="container-fluid">
      <div class="section-head">
        <p class="text-eyebrow" data-reveal>01 · About</p>
        <h2 class="text-display" data-section-heading data-split="words">
          Building software that matters
        </h2>
      </div>

      <div class="about-grid">
        <div class="about-copy" data-reveal>
          <p><RichText :text="fill(about)" /></p>
        </div>

        <div class="stats" data-reveal-group>
          <div v-for="s in stats()" :key="s.label" class="stat" data-reveal-item>
            <span class="stat-num" :data-counter="s.value" :data-suffix="s.suffix">{{ s.value }}{{ s.suffix }}</span>
            <span class="stat-label">{{ s.label }}</span>
          </div>
        </div>
      </div>

      <div class="about-meta" data-reveal>
        <div v-for="m in meta" :key="m.label">
          <p class="meta-label">{{ m.label }}</p>
          <p class="meta-value">{{ m.value }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { about, fill, meta, stats } from '~/data/profile'
</script>

<style scoped>
#about {
  height: 100vh;
  overflow: hidden;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.about-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 5rem;
  align-items: start;
  margin-bottom: 4rem;
}
.about-copy p {
  font-size: 1rem;
  line-height: 1.65;
  letter-spacing: 0.06em;
  font-weight: 300;
  color: rgba(240,248,255,0.7);
}
@media (min-width: 992px) { .about-copy p { font-size: 1.25rem; } }
.about-copy :deep(strong) {
  background: linear-gradient(transparent 64%, rgba(244,169,73,0.28) 64%);
  padding: 0 2px;
}
.about-copy strong {
  color: var(--c-text);
  font-weight: 600;
}

.stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
.stat {
  position: relative;
  border-top: 1px solid rgba(255,255,255,0.08);
  padding-top: 18px;
  transition: border-top-color 0.3s ease;
}
.stat::before {
  content: '';
  position: absolute;
  top: -1px;
  left: 0;
  width: 100%;
  height: 1px;
  background: var(--c-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.8s cubic-bezier(0.88, 0, 0.265, 1);
}
.stat:hover::before { transform: scaleX(1); }
.stat-num { font-variant-numeric: tabular-nums; }
.stat-num {
  display: block;
  font-family: 'Source Sans Pro', sans-serif;
  font-size: clamp(2.4rem, 5vw, 3.5rem);
  font-weight: 800;
  color: var(--c-accent);
  line-height: 1;
  letter-spacing: -0.04em;
  margin-bottom: 8px;
}
.stat-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--c-muted);
}

.about-meta {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5rem;
  padding-top: 3rem;
  border-top: 1px solid rgba(255,255,255,0.06);
}
.meta-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--c-muted);
  margin-bottom: 8px;
}
.meta-value {
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--c-secondary);
}

@media (max-width: 800px) {
  .about-grid { grid-template-columns: 1fr; gap: 3rem; }
  .about-meta { grid-template-columns: 1fr; gap: 1.75rem; }
  .stats { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 767px) {
  #about {
    height: auto;
    min-height: 100svh;
    overflow: visible;
    scroll-snap-align: none;
    scroll-snap-stop: unset;
    display: block;
    padding: clamp(80px, 12vh, 140px) 0;
  }
}
</style>
