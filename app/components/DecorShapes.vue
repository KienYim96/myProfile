<template>
  <div class="decor-wrap" aria-hidden="true">
    <!-- Hero variant -->
    <template v-if="variant === 'hero'">
      <img class="d-dots-decor" src="/side-dots.webp" alt="" loading="lazy" />
      <img class="d-romb1" src="/purple_romb1.webp" alt="" loading="lazy" />
      <img class="d-sphere d-sphere-hero" src="/sphere_lg.webp" alt="" loading="lazy" />
    </template>

    <!-- About variant -->
    <template v-else-if="variant === 'about'">
      <img class="d-cube2" src="/dark_cube2.webp" alt="" loading="lazy" />
      <img class="d-romb2" src="/purple_romb2.webp" alt="" loading="lazy" />
      <img class="d-t-mark" src="/T.webp" alt="" loading="lazy" />
      <img class="d-sphere d-sphere-about" src="/sphere_lg.webp" alt="" loading="lazy" />
    </template>

    <!-- Skills variant -->
    <template v-else-if="variant === 'skills'">
      <img class="d-sphere d-sphere-skills" src="/sphere_lg.webp" alt="" loading="lazy" />
    </template>

    <!-- Projects variant -->
    <template v-else-if="variant === 'projects'">
      <img class="d-cube1" src="/dark_cube1.webp" alt="" loading="lazy" />
      <img class="d-romb-dark" src="/dark_romb.webp" alt="" loading="lazy" />
      <img class="d-sphere-sm1" src="/sphere_md.webp" alt="" loading="lazy" />
      <img class="d-sphere-sm2" src="/sphere_sm.webp" alt="" loading="lazy" />
    </template>

    <!-- Contact variant -->
    <template v-else-if="variant === 'contact'">
      <img class="d-cube-white" src="/white_cube1.webp" alt="" loading="lazy" />
      <img class="d-sphere d-sphere-contact" src="/sphere_lg.webp" alt="" loading="lazy" />
      <img class="d-sphere d-sphere-contact-bottom" src="/sphere_lg.webp" alt="" loading="lazy" />
    </template>
  </div>
</template>

<script setup lang="ts">
defineProps<{ variant: 'hero' | 'about' | 'skills' | 'projects' | 'contact' }>()
</script>

<style scoped>
.decor-wrap {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

/* ── Shared sphere blur ────────────────────────── */
.d-sphere {
  position: absolute;
  filter: blur(6px);
  opacity: 0.4;
  pointer-events: none;
}
@media (min-width: 768px) {
  .d-sphere { opacity: 0.7; }
}

/* ── Hero ──────────────────────────────────────── */
.d-dots-decor {
  position: absolute;
  bottom: 0;
  top: 0;
  right: -10%;
  margin: auto 0;
  transform: rotate(90deg);
  z-index: -1;
  opacity: 0.5;
}
.d-romb1 {
  position: absolute;
  bottom: 20px;
  left: 0;
  right: 0;
  margin: 0 auto;
  max-width: 200px;
  opacity: 0.7;
  display: none;
  transform: translateX(-350px);
  animation: floatX 11s ease-in-out infinite;
}
@media (min-width: 768px) { .d-romb1 { display: block; } }

.d-sphere-hero {
  bottom: -450px;
  left: -650px;
  animation: floatSphereHero 9s ease-in-out infinite;
}
@media (min-width: 768px) { .d-sphere-hero { left: -550px; } }

/* ── About ─────────────────────────────────────── */
.d-cube2 {
  position: absolute;
  bottom: -200px;
  left: 10%;
  max-width: 100px;
  opacity: 0.7;
  z-index: -1;
  animation: floatY 11s ease-in-out infinite;
}
@media (min-width: 768px) { .d-cube2 { max-width: 200px; } }
.d-romb2 {
  position: absolute;
  top: -170px;
  right: -200px;
  max-width: 100px;
  opacity: 0.7;
  z-index: -1;
  animation: floatX 13s ease-in-out infinite;
}
@media (min-width: 768px) { .d-romb2 { max-width: 150px; } }
.d-t-mark {
  position: absolute;
  inset: 0;
  margin: auto auto auto 30%;
  max-width: 500px;
  opacity: 0.1;
  z-index: -1;
  filter: drop-shadow(10px 10px 5px #000);
  pointer-events: none;
}
.d-sphere-about {
  bottom: -450px;
  right: -650px;
  animation: floatY 9s ease-in-out infinite;
}
@media (min-width: 768px) { .d-sphere-about { right: -550px; } }

/* ── Skills ────────────────────────────────────── */
.d-sphere-skills {
  bottom: -450px;
  left: -650px;
  animation: floatSphereHero 11s ease-in-out infinite;
}
@media (min-width: 768px) { .d-sphere-skills { left: -550px; } }

/* ── Projects ──────────────────────────────────── */
.d-cube1 {
  position: absolute;
  top: 10%;
  right: 5%;
  max-width: 120px;
  opacity: 0.6;
  z-index: -1;
  animation: floatY 9s ease-in-out infinite;
}
.d-romb-dark {
  position: absolute;
  bottom: 10%;
  left: 5%;
  max-width: 100px;
  opacity: 0.5;
  z-index: -1;
  animation: floatX 12s ease-in-out infinite;
}
.d-sphere-sm1 {
  position: absolute;
  top: -80px;
  left: -120px;
  opacity: 0.4;
  filter: blur(4px);
  animation: floatY 8s ease-in-out infinite;
}
.d-sphere-sm2 {
  position: absolute;
  bottom: -40px;
  right: -60px;
  opacity: 0.35;
  filter: blur(3px);
  animation: floatX 10s ease-in-out infinite reverse;
}

/* ── Contact ───────────────────────────────────── */
.d-cube-white {
  position: absolute;
  bottom: 0;
  right: 100px;
  max-width: 150px;
  opacity: 0.7;
  z-index: -1;
  animation: floatY 10s ease-in-out infinite;
}
.d-sphere-contact {
  top: -400px;
  right: -650px;
  animation: floatY 9s ease-in-out infinite;
}
@media (min-width: 768px) { .d-sphere-contact { right: -550px; } }
.d-sphere-contact-bottom {
  bottom: -450px;
  left: -650px;
  animation: floatSphereHero 13s ease-in-out infinite;
}
@media (min-width: 768px) { .d-sphere-contact-bottom { left: -550px; } }

/* ── Keyframes ─────────────────────────────────── */
@keyframes floatY {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-20px); }
}
@keyframes floatX {
  0%, 100% { transform: translateX(0); }
  50%       { transform: translateX(20px); }
}
@keyframes floatSphereHero {
  0%, 100% { transform: rotate(180deg) translateY(0); }
  50%       { transform: rotate(180deg) translateY(-20px); }
}

@media (max-width: 767px) {
  .d-cube2, .d-romb2, .d-t-mark, .d-cube-white,
  .d-cube1, .d-romb-dark { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .d-sphere, .d-cube2, .d-romb2, .d-cube1,
  .d-romb-dark, .d-cube-white, .d-sphere-sm1,
  .d-sphere-sm2, .d-romb1 { animation: none; }
}
</style>
