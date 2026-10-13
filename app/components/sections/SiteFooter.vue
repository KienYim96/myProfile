<template>
  <footer class="footer">
    <div class="container-fluid footer-inner">
      <span>© {{ profile.name }}</span>
      <span class="muted">Built with Nuxt · Tailwind · GSAP</span>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { profile } from '~/data/profile'
</script>

<style scoped>
.footer { scroll-snap-align: none; }

.footer {
  padding: 40px 0;
  border-top: 1px solid rgba(255,255,255,0.06);
}
.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  color: var(--c-muted);
}


@media (max-width: 800px) {
  .footer-inner { flex-direction: column; gap: 10px; }
}
</style>
