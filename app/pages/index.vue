<template>
  <main id="main" tabindex="-1">
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ExperienceSection />
    <ContactSection />
    <SiteFooter />
  </main>
</template>

<script setup lang="ts">
import { fill } from '~/data/profile'

const description = fill('Full-Stack Developer · Vue + Laravel · {years} years shipping healthcare, fintech, and brand-marketing web applications across Malaysia & Singapore.')
useSeoMeta({
  description,
  ogDescription: fill('Vue + Laravel · {years} years · KL / Singapore')
})
</script>
