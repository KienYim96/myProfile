<template>
  <div class="decor-wrap" aria-hidden="true" data-reveal-group>
    <template v-if="variant === 'hero'">
      <span class="dots" />
      <CodeBlur class="hero-code" />
    </template>

    <template v-else-if="variant === 'skills'">
      <CodeBlur class="skills-code" />
      <KeyCap name="cap-braces" class="skills-cap" :depth="20" :seconds="10" />
    </template>

    <template v-else-if="variant === 'projects'">
      <CodeBlur class="projects-code" />
    </template>

    <template v-else-if="variant === 'contact'">
      <CodeBlur class="contact-code" />
      <KeyCap name="cap-enter" class="contact-cap" :depth="22" :seconds="8" />
    </template>
  </div>
</template>

<script setup lang="ts">
/** Background shapes for one section. All artwork is original, see public/graphics */
defineProps<{ variant: 'hero' | 'skills' | 'projects' | 'contact' }>()
</script>

<style scoped>
.decor-wrap {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}
.dots {
  position: absolute;
  top: 12%;
  right: 0;
  width: 46%;
  height: 62%;
  background: radial-gradient(circle, rgba(240, 248, 255, 0.2) 1px, transparent 1.5px) 0 0 / 40px 40px;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 40%);
  mask-image: linear-gradient(90deg, transparent, #000 40%);
}
.hero-code { top: -26px; right: -30px; }
.skills-code { bottom: -34px; left: -24px; }
.projects-code { right: -40px; bottom: -30px; }
.contact-code { top: -30px; right: -46px; }

.skills-cap,
.contact-cap { position: absolute; }
.skills-cap { right: 2%; bottom: 1.5%; width: clamp(90px, 15vh, 140px); }
.contact-cap { right: 3.5%; bottom: 1%; width: clamp(110px, 21vh, 210px); }

/* The skills grid fills these sizes and would cover the key */
@media (max-width: 61.25em), (max-height: 51.1875em) {
  .skills-cap { display: none; }
}

@media print, (max-width: 47.9375em), (max-height: 37.5em), (max-width: 61.25em) and (max-height: 56.1875em) {
  .dots { width: 100%; height: 40%; top: 0; opacity: 0.6; }
  .code-blur { font-size: 10px; }
  .contact-cap { right: 8px; bottom: calc(var(--globe-w) + 52px); width: 130px; }
}
</style>
