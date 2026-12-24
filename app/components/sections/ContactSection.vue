<template>
  <section id="contact" class="section" aria-label="Contact">
    <ParticleGlobe />
    <DecorShapes variant="contact" />
    <span class="ghost-num" aria-hidden="true" data-ghost>05</span>
    <div class="container-fluid">
      <div class="section-head">
        <p class="text-eyebrow" data-reveal>05 · Contact</p>
        <SplitText class="text-display" data-section-heading text="Let's work together" />
      </div>

      <div class="contact-grid" data-reveal-group>
        <a class="contact-card" :href="`mailto:${profile.email}`" data-reveal-item>
          <p class="cc-label">Email</p>
          <p class="cc-value">{{ profile.email }}</p>
        </a>
        <div class="contact-card" data-reveal-item>
          <p class="cc-label">Location</p>
          <p class="cc-value">{{ profile.location }}</p>
        </div>
        <a class="contact-card" :href="profile.github" target="_blank" rel="noopener" data-reveal-item>
          <p class="cc-label">GitHub</p>
          <p class="cc-value">{{ stripProtocol(profile.github) }}</p>
        </a>
        <a v-if="profile.linkedin" class="contact-card" :href="profile.linkedin" target="_blank" rel="noopener" data-reveal-item>
          <p class="cc-label">LinkedIn</p>
          <p class="cc-value">{{ stripProtocol(profile.linkedin) }}</p>
        </a>
      </div>

      <p class="contact-note" data-reveal>
        For a quick intro: please mention the company, the rough scope, and how
        you'd like to take the conversation forward. I'll respond within a couple
        of working days.
      </p>

      <a v-magnetic="0.25" :href="`mailto:${profile.email}`" class="contact-cta" data-reveal>
        Send a message
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { profile } from '~/data/profile'

const stripProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '')
</script>

<style scoped>
#contact {
  height: 100vh;
  overflow: hidden;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: flex;
  align-items: center;
  position: relative;
}

/* Push contact content to right half — globe lives on the left */
#contact .container-fluid {
  position: relative;
  z-index: 2;
  margin-left: 48%;
  width: 52%;
  max-width: 40rem;
  padding-left: clamp(16px, 3vw, 40px);
  padding-right: clamp(24px, 5vw, 64px);
}
#contact .section-head { margin-bottom: 1.5rem; }

@media (max-width: 48em) {
  #contact .container-fluid {
    margin-left: 0;
    width: 100%;
    max-width: 100%;
  }
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 1.5rem;
}
.contact-card {
  display: block;
  padding: 28px 30px;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 14px;
  text-decoration: none;
  color: inherit;
  transition: border-color 0.3s ease, background 0.3s ease, transform 0.3s ease;
}
.contact-card:hover {
  border-color: rgba(244,169,73,0.4);
  background: rgba(244,169,73,0.04);
  transform: translateY(-3px);
}
.cc-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--c-muted);
  margin-bottom: 8px;
}
.cc-value {
  font-size: 1.05rem;
  color: var(--c-text);
}

.contact-note {
  max-width: 40rem;
  font-size: 0.95rem;
  line-height: 1.65;
  color: rgba(220,220,232,0.78);
  margin-bottom: 2rem;
}

.contact-cta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 0.5rem;
  padding: 14px 28px;
  background: var(--c-accent);
  color: var(--c-bg);
  font-weight: 700;
  font-size: 0.95rem;
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.25s ease, transform 0.25s ease;
}
.contact-cta:hover {
  background: var(--c-accent-hover);
  transform: translateY(-2px);
}
.contact-cta svg {
  transition: transform 0.25s ease;
}
.contact-cta:hover svg {
  transform: translateX(4px);
}

@media (max-width: 50em) {
  .contact-grid { grid-template-columns: 1fr; }
}

/* Short laptop windows: keep the heading clear of the logo and the button on screen */
@media (min-width: 48em) and (max-height: 47.5em) {
  #contact .section-head { margin-bottom: 1rem; }
  #contact .section-head .text-eyebrow { margin-bottom: 10px; }
  #contact .section-head .text-display { font-size: clamp(2.25rem, min(6vw, 9vh), 4rem); }
  .contact-card { padding: 16px 22px; }
  .contact-note { margin-bottom: 1.1rem; line-height: 1.5; }
}

@media print, (max-width: 47.9375em), (max-height: 37.5em), (max-width: 61.25em) and (max-height: 56.1875em) {
  #contact {
    height: auto;
    min-height: 100svh;
    overflow: visible;
    scroll-snap-align: none;
    scroll-snap-stop: unset;
    display: block;
    padding: clamp(80px, 12vh, 140px) 0;
  }

  /* Contact: full width, with the globe under the button */
  #contact {
    --globe-w: min(76vw, 320px);
    padding-bottom: calc(var(--globe-w) + 80px);
  }
  #contact:not(:has(.globe-wrap)) { --globe-w: 0px; }
  #contact .container-fluid {
    margin-left: auto;
    width: 100%;
    max-width: 77.5rem;
    padding-left: clamp(24px, 5vw, 64px);
    padding-right: clamp(24px, 5vw, 64px);
  }
  #contact .section-head { margin-bottom: 1.5rem; }
}
</style>
