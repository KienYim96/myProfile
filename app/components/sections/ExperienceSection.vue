<template>
  <section id="projects" class="section-horizontal">
    <DecorShapes variant="projects" />
    <!-- Heading sits as absolute overlay — does not scroll with cards -->
    <div class="container-fluid h-head">
      <p class="text-eyebrow" data-reveal>03 · Experience</p>
      <h2 class="text-display" data-section-heading data-split="words">
        Selected work
      </h2>
      <p class="h-hint">Scroll →</p>
    </div>

    <div class="timeline horizontal-track" data-reveal-group>
      <article v-for="role in roles" :key="role.org" class="role" data-reveal-item>
        <img
          v-if="role.logo"
          class="role-logo"
          :class="{ 'role-logo--color': role.logoKeepColor, 'role-logo--square': role.logoSquare }"
          :src="role.logo"
          :alt="role.org"
          loading="lazy"
        />
        <p class="role-period">{{ role.period }}</p>
        <h3 class="role-org">{{ role.org }}</h3>
        <p class="role-title">{{ role.title }}</p>
        <p class="role-body"><RichText :text="role.body" /></p>
        <p class="role-stack">{{ role.stack.join(' · ') }}</p>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { roles } from '~/data/profile'
</script>

<style scoped>
/* Projects: native horizontal scroll-snap, no CSS vertical snap (JS handles it) */
#projects {
  height: 100vh;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  scrollbar-width: none;
  -ms-overflow-style: none;
  position: relative;
}
#projects::-webkit-scrollbar { display: none; }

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
.role-body strong { color: var(--c-text); font-weight: 600; }
.role-stack {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  color: var(--c-muted);
  letter-spacing: 0.05em;
}

/* ============ HORIZONTAL SCROLL — Experience section ============ */
.section-horizontal {
  height: 100vh;
  padding: 0;
  overflow-x: auto;
  overflow-y: hidden;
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
.h-hint {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--c-accent);
  margin-top: 24px;
  animation: nudgeRight 2s ease-in-out infinite;
}
@keyframes nudgeRight {
  0%, 100% { transform: translateX(0); opacity: 0.8; }
  50%       { transform: translateX(10px); opacity: 1; }
}

.timeline.horizontal-track {
  display: flex;
  flex-direction: row;
  gap: 0;
  padding: 0;
  width: max-content;
  height: 100%;
}

.timeline.horizontal-track .role {
  flex: 0 0 100vw;
  width: 100vw;
  height: 100%;
  padding: clamp(140px, 22vh, 200px) clamp(48px, 8vw, 120px) clamp(60px, 8vh, 100px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: transparent;
  border: none;
  border-left: 1px solid rgba(255,255,255,0.06);
  border-radius: 0;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  transition: border-color 0.3s ease;
}
.timeline.horizontal-track .role:first-child { border-left: none; }
.timeline.horizontal-track .role:hover {
  border-color: rgba(244,169,73,0.3);
}
.timeline.horizontal-track .role-body {
  max-width: 680px;
}

@media (max-width: 800px) {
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
    scroll-snap-type: none;
    scroll-snap-align: none;
  }
  .timeline.horizontal-track {
    flex-direction: column;
    width: 100%;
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
    padding: 30px 0;
    scroll-snap-align: none;
  }
  .timeline.horizontal-track .role:last-child {
    margin-right: 0;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }
  .h-hint { display: none; }
  .h-head { position: static; padding: 0 clamp(24px, 5vw, 64px); margin-bottom: 2rem; }
}
</style>
