<template>
  <main id="main" tabindex="-1">
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ProjectSection v-for="p in projects" :key="p.id" :project="p" />
    <ExperienceSection />
    <ContactSection />
    <SiteFooter />
  </main>
</template>

<script setup lang="ts">
import { profile, projects } from '~/data/profile'

// The start year, not {years}: nothing updates these between builds
const since = profile.careerStart.slice(0, 4)
useSeoMeta({
  description: `Full-Stack Developer · Vue + Laravel · Shipping healthcare, fintech, and brand-marketing web applications across Malaysia & Singapore since ${since}.`,
  ogDescription: `Vue + Laravel · since ${since} · KL / Singapore`
})
</script>
