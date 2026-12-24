<template>
  <a :href="home ? '#home' : asset('/')" class="brand" :class="{ flow: !home }" :aria-label="home ? 'Back to top' : 'Home'">
    <span class="brand-mark">YCK<span class="brand-dot">.</span></span>
    <span class="brand-role">{{ profile.role }}</span>
  </a>
</template>

<script setup lang="ts">
import { profile } from '~/data/profile'

const home = useRoute().path === '/'
const asset = usePublicAsset()
</script>

<style scoped>
.brand {
  position: fixed;
  top: 26px;
  left: clamp(24px, 3vw, 40px);
  z-index: 50;
  display: inline-flex;
  align-items: baseline;
  gap: 14px;
  color: var(--c-text);
  text-decoration: none;
}
.brand-mark {
  font-family: 'Source Sans Pro', sans-serif;
  font-weight: 900;
  font-size: 1.45rem;
  letter-spacing: -0.04em;
  line-height: 1;
}
.brand-dot { color: var(--c-accent); }
.brand-role {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--c-muted);
  padding-left: 14px;
  border-left: 1px solid rgba(255, 255, 255, 0.12);
  transition: color 0.3s ease;
}
.brand:hover .brand-role { color: var(--c-accent); }
@media (max-width: 47.9375em) {
  .brand { top: 22px; }
  .brand-role { display: none; }
}
/* Phone layout: sections scroll under it there, so it stays at the top of the page */
@media (max-width: 47.9375em), (max-height: 37.5em), (max-width: 61.25em) and (max-height: 56.1875em) {
  .brand { position: absolute; }
}
/* Same on a blog post */
.brand.flow { position: absolute; }
</style>
