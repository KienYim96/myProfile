<template>
  <section id="skills" class="section">
    <DecorShapes variant="skills" />
    <div class="container-fluid">
      <div class="section-head">
        <p class="text-eyebrow" data-reveal>02 · Skills</p>
        <h2 class="text-display" data-section-heading data-split="words">
          The stack
        </h2>
      </div>

      <div class="skill-grid" data-reveal-group>
        <div v-for="group in skillGroups" :key="group.label" class="skill-cat" data-reveal-item>
          <p class="cat-label">{{ group.label }}</p>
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

.skill-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.06);
}
@media (max-width: 980px) {
  .skill-grid { grid-template-columns: repeat(2, 1fr); }
}
.skill-cat {
  background: var(--c-bg);
  padding: 18px 22px;
  transition: background 0.3s ease;
}
.skill-cat:hover { background: #141414; }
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
.skill-cat li:hover .tech-ic { opacity: 1; }

@media (max-width: 800px) {
  .skill-grid { grid-template-columns: 1fr; }
}

@media (max-width: 767px) {
  #skills {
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
