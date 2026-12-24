<template>
  <!-- LEFT RAIL — social links -->
  <div class="rail rail-left">
    <a class="rail-icon" :href="profile.github" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
    </a>
    <a v-if="profile.linkedin" class="rail-icon" :href="profile.linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/></svg>
    </a>
    <a class="rail-icon" :href="`mailto:${profile.email}`" aria-label="Email">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></svg>
    </a>
    <span class="rail-line"></span>
  </div>

  <!-- RIGHT RAIL — scrollspy section nav -->
  <div class="rail rail-right">
    <nav class="side-nav" aria-label="Sections">
      <a
        v-for="s in sections"
        :key="s.id"
        :href="`#${s.id}`"
        class="side-dot"
        :class="{ active: active === s.id }"
        :aria-label="s.label"
        @click.prevent="goTo(s.id)"
      >
        <span class="dot"></span>
        <span class="dot-label">{{ s.label }}</span>
      </a>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { profile, projects } from '~/data/profile'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  ...projects.map(p => ({ id: p.id, label: p.navLabel })),
  { id: 'projects', label: 'Work' },
  { id: 'contact', label: 'Contact' }
]

const active = ref('') // empty on the hero, which has no dot
let scrollFn: (() => void) | null = null

function goTo(id: string) {
  goToSection(id)
}

// Position-based scrollspy: the last section whose top has crossed
// the 40%-viewport mark is active. Deterministic — unaffected by the
// pinned horizontal #projects section or IntersectionObserver timing.
function updateActive() {
  const mark = window.innerHeight * 0.4
  let current = ''
  for (const s of sections) {
    const el = document.getElementById(s.id)
    if (el && el.getBoundingClientRect().top <= mark) current = s.id
  }
  active.value = current
}

onMounted(() => {
  scrollFn = () => requestAnimationFrame(updateActive)
  window.addEventListener('scroll', scrollFn, { passive: true })
  updateActive()
})

onBeforeUnmount(() => {
  if (scrollFn) window.removeEventListener('scroll', scrollFn)
})
</script>

<style scoped>
.rail {
  position: fixed;
  top: 0;
  height: 100vh;
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  pointer-events: none;
}
.rail > * { pointer-events: auto; }

.rail-left { left: 36px; justify-content: flex-end; padding-bottom: 24px; }
.rail-right { right: 36px; justify-content: center; }

.rail-icon {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  color: #8a8a92;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 50%;
  transition: color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
}
.rail-icon:hover {
  color: #f4a949;
  border-color: rgba(244,169,73,0.45);
  transform: translateY(-3px);
}

.rail-line {
  width: 1px;
  height: 90px;
  background: linear-gradient(to bottom, rgba(255,255,255,0.18), transparent);
}

.side-nav {
  display: flex;
  flex-direction: column;
  gap: 22px;
  align-items: flex-end;
}
/* Only the dot takes clicks: the label lies over the content, the Kudenz video included */
.side-dot {
  position: relative;
  padding: 10px;
  margin: -10px;
}
.dot {
  display: block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255,255,255,0.2);
  transition: background 0.25s ease, transform 0.25s ease;
}
.dot-label {
  position: absolute;
  top: 50%;
  right: 100%;
  pointer-events: none;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #8a8a92;
  opacity: 0;
  transform: translate(8px, -50%);
  transition: opacity 0.25s ease, transform 0.25s ease, color 0.25s ease;
  white-space: nowrap;
}
.side-dot:hover .dot-label { opacity: 1; transform: translate(0, -50%); }
.side-dot:hover .dot { background: #8a8a92; }
.side-dot.active .dot {
  background: #f4a949;
  transform: scale(1.4);
}
.side-dot.active .dot-label {
  opacity: 1;
  transform: translate(0, -50%);
  color: #f4a949;
}

/* Too narrow for the label to sit beside the content: show it on hover only, on its own background */
@media (max-width: 83.6875em) {
  .side-dot.active:not(:hover):not(:focus-visible) .dot-label { opacity: 0; }
  .dot-label { padding: 3px 8px; background: #141416; border-radius: 4px; }
}

/* Side margins narrower than the icons: move them out towards the edge */
@media (max-width: 78.6875em) {
  .rail-left { left: 10px; }
}

@media (max-width: 68.75em) {
  .rail { display: none; }
}
</style>
