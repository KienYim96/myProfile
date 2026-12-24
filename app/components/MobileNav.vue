<template>
  <!-- Hamburger trigger button -->
  <button
    class="hamburger"
    :class="{ open: isOpen }"
    aria-label="Toggle navigation"
    :aria-expanded="isOpen"
    @click="toggle"
  >
    <span></span>
    <span></span>
    <span></span>
  </button>

  <!-- Overlay backdrop -->
  <Transition name="fade">
    <div v-if="isOpen" class="overlay-backdrop" @click="close" />
  </Transition>

  <!-- Slide-in side nav panel -->
  <Transition name="slide">
    <nav v-if="isOpen" class="overlay-nav" aria-label="Mobile navigation">
      <div class="overlay-nav-inner">
        <div class="overlay-links">
          <a
            v-for="s in sections"
            :key="s.id"
            :href="`#${s.id}`"
            class="overlay-link"
            @click="navTo(s.id)"
          >
            <span class="overlay-link-num">{{ s.num }}</span>
            <span class="overlay-link-label">{{ s.label }}</span>
          </a>
        </div>

        <div class="overlay-socials">
          <a :href="profile.github" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="overlay-social-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
          </a>
          <a v-if="profile.linkedin" :href="profile.linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="overlay-social-icon">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/></svg>
          </a>
          <a :href="`mailto:${profile.email}`" aria-label="Email" class="overlay-social-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/></svg>
          </a>
        </div>
      </div>
    </nav>
  </Transition>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { profile, projects } from '~/data/profile'

const isOpen = ref(false)

const sections = [
  { id: 'about',    num: '01', label: 'About' },
  { id: 'skills',   num: '02', label: 'Skills' },
  ...projects.map(p => ({ id: p.id, num: '03', label: p.navLabel })),
  { id: 'projects', num: '04', label: 'Experience' },
  { id: 'contact',  num: '05', label: 'Contact' }
]

function toggle() { isOpen.value = !isOpen.value }
function close()  { isOpen.value = false }

function navTo(id: string) {
  close()
  setTimeout(() => {
    goToSection(id)
  }, 300)
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<style scoped>
/* ── Hamburger button ──────────────────────────── */
.hamburger {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 1001;
  width: 44px;
  height: 44px;
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;
  background: rgba(20, 20, 22, 0.85);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px;
  cursor: pointer;
  padding: 0;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: border-color 0.25s ease, background 0.25s ease;
}
.hamburger:hover {
  border-color: rgba(244,169,73,0.45);
  background: rgba(20,20,22,0.95);
}
.hamburger span {
  display: block;
  width: 22px;
  height: 2px;
  background: #c8c8d2;
  border-radius: 2px;
  transition: transform 0.3s ease, opacity 0.3s ease, background 0.25s ease;
  transform-origin: center;
}
.hamburger:hover span { background: #f4a949; }
.hamburger.open span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
.hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
.hamburger.open span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

/* ── Overlay backdrop ──────────────────────────── */
.overlay-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  z-index: 999;
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
}

/* ── Side nav panel ────────────────────────────── */
.overlay-nav {
  position: fixed;
  top: 0;
  right: 0;
  width: min(320px, 85vw);
  height: 100vh;
  background: #1a1a1e;
  border-left: 1px solid rgba(255,255,255,0.08);
  z-index: 1000;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.overlay-nav-inner {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 100%; /* not height: on short screens the first links would sit above the top, out of reach */
  padding: 80px 40px 48px;
}

.overlay-links {
  display: flex;
  flex-direction: column;
  gap: 0;
  margin-bottom: 56px;
}
.overlay-link {
  display: flex;
  align-items: baseline;
  gap: 16px;
  text-decoration: none;
  padding: 14px 0;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  transition: padding-left 0.25s ease;
}
.overlay-link:first-child { border-top: 1px solid rgba(255,255,255,0.05); }
.overlay-link:hover { padding-left: 8px; }
.overlay-link-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.18em;
  color: #f4a949;
  flex-shrink: 0;
}
.overlay-link-label {
  font-family: 'Source Sans Pro', sans-serif;
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: #f0f8ff;
  transition: color 0.25s ease;
}
.overlay-link:hover .overlay-link-label { color: #f4a949; }

.overlay-socials {
  display: flex;
  gap: 14px;
}
.overlay-social-icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  color: #8a8a92;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 50%;
  transition: color 0.25s ease, border-color 0.25s ease;
}
.overlay-social-icon:hover {
  color: #f4a949;
  border-color: rgba(244,169,73,0.45);
}

/* ── Visibility: only show at ≤1100px ─────────── */
@media (max-width: 68.75em) {
  .hamburger { display: flex; }
}

/* ── Transitions ──────────────────────────────── */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.slide-enter-active, .slide-leave-active { transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1); }
.slide-enter-from, .slide-leave-to { transform: translateX(100%); }
</style>
