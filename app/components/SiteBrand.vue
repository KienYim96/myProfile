<template>
  <a href="#home" class="brand" aria-label="Back to top">
    <span class="brand-mark">YCK<span class="brand-dot">.</span></span>
    <span class="brand-role">{{ profile.role }}</span>
  </a>
</template>

<script setup lang="ts">
import { profile } from '~/data/profile'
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
@media (max-width: 767px) {
  .brand { top: 22px; }
  .brand-role { display: none; }
}
</style>
