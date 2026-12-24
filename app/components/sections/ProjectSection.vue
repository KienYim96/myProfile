<template>
  <section :id="project.id" class="section project" :aria-label="project.navLabel">
    <span class="ghost-num" aria-hidden="true" data-ghost>03</span>
    <FlowWires />
    <div class="container-fluid">
      <div :class="{ 'project-top': project.video || project.art }">
        <div class="section-head">
          <p class="text-eyebrow" data-reveal>03 · {{ project.kind }}</p>
          <SplitText class="text-display" data-section-heading :text="project.headline" />
        </div>

        <div class="project-intro">
          <div data-reveal>
            <h3 class="project-name">{{ project.name }} <span class="project-period">{{ project.period }}</span></h3>
            <p class="project-summary"><RichText :text="project.summary" /></p>
            <a v-if="project.link" class="project-link" :href="project.link.href" target="_blank" rel="noopener noreferrer">
              {{ project.link.label }} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div v-if="project.video" class="project-video" data-reveal>
          <video
            controls
            playsinline
            preload="none"
            width="1600"
            height="900"
            :src="asset(project.video.src)"
            :poster="asset(project.video.poster)"
            :aria-label="project.video.label"
          ></video>
        </div>

        <div v-else-if="project.art || project.stats" class="project-aside">
          <div v-if="project.art" data-reveal>
            <img class="project-art" :src="asset(project.art)" data-depth="10" width="1400" height="640" alt="" loading="lazy" decoding="async" />
          </div>
          <div v-if="project.stats" class="project-stats" data-reveal-group>
            <div v-for="s in project.stats" :key="s.label" data-reveal-item>
              <span class="stat-num" data-counter>{{ s.value }}{{ s.suffix }}</span>
              <span class="stat-label">{{ s.label }}</span>
            </div>
          </div>
        </div>
      </div>

      <ol class="flow" data-reveal-group>
        <li v-for="(step, i) in project.steps" :key="step.title" class="flow-step" data-reveal-item>
          <p class="flow-title"><span class="flow-num" aria-hidden="true">{{ i + 1 }}</span>{{ step.title }}</p>
          <p class="flow-tags">
            <span v-for="t in step.tags" :key="t" class="flow-tag" :class="`flow-tag--${t.toLowerCase()}`">{{ t }}</span>
          </p>
          <p class="flow-body">{{ step.body }}</p>
        </li>
      </ol>

      <!-- One reveal group: on short screens the stack alone sits below the reveal line and would stay hidden -->
      <div data-reveal-group>
        <div class="solved">
          <div v-for="c in project.challenges" :key="c.title" data-reveal-item>
            <h4 class="solved-title">{{ c.title }}</h4>
            <p class="solved-body">{{ c.body }}</p>
          </div>
        </div>

        <ul class="project-stack" aria-label="Technologies used" data-reveal-item>
          <li v-for="t in project.stack" :key="t" class="chip chip--mono">{{ t }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Project } from '~/types/profile'

defineProps<{ project: Project }>()
const asset = usePublicAsset()
</script>

<style scoped>
.project {
  height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.project .section-head { margin-bottom: 1.25rem; }
.project .section-head .text-eyebrow { margin-bottom: 14px; }
.project .section-head .text-display { font-size: clamp(2rem, 5vw, 3.5rem); }

.project-intro {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 3.5rem;
  align-items: end;
  margin-bottom: 1.5rem;
}
.project-name {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--c-text);
  margin-bottom: 6px;
}
.project-period {
  margin-left: 10px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--c-muted);
  white-space: nowrap;
}
.project-summary {
  max-width: 62ch;
  line-height: 1.55;
  color: var(--c-secondary);
}
.project-summary :deep(strong) { color: var(--c-text); font-weight: 600; }

.project-link {
  display: inline-block;
  margin-top: 10px;
  font-weight: 600;
  color: var(--c-accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}
.project-link:hover { color: var(--c-accent-hover); }

/* With a video or artwork: heading and text on the left, the visual beside both */
.project-top {
  display: grid;
  grid-template-columns: 1fr minmax(0, 27rem);
  column-gap: 3.5rem;
  align-items: center;
  margin-bottom: 1.5rem;
}
.project-top .section-head { grid-column: 1; align-self: end; margin-bottom: 1rem; }
.project-top .project-intro { grid-column: 1; align-self: start; grid-template-columns: 1fr; margin-bottom: 0; }
.project-video,
.project-aside { grid-column: 2; grid-row: 1 / span 2; }
.project-art { display: block; width: 100%; height: auto; }
.project-video video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  border: 1px solid rgba(255,255,255,0.14);
  background: var(--c-bg);
}

.project-stats { display: flex; justify-content: center; gap: 2.5rem; margin-top: 0.75rem; }
.stat-num {
  display: block;
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
  color: var(--c-accent);
  margin-bottom: 6px;
}
.stat-label {
  display: block;
  font-size: 0.85rem;
  color: var(--c-muted);
}

/* The pipeline itself: one row, left to right, joined by arrows */
.flow {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  border: 1px solid rgba(255,255,255,0.08);
  background: var(--c-bg);
}
.flow-step {
  position: relative;
  padding: 16px 20px 18px;
}
.flow-step + .flow-step { border-left: 1px solid rgba(255,255,255,0.08); }
.flow-step + .flow-step::before {
  content: '';
  position: absolute;
  top: 24px;
  left: -5px;
  width: 8px;
  height: 8px;
  border-top: 1px solid var(--c-accent);
  border-right: 1px solid var(--c-accent);
  background: var(--c-bg);
  transform: rotate(45deg);
}
.flow-title {
  font-weight: 700;
  color: var(--c-text);
  margin-bottom: 4px;
}
.flow-num {
  margin-right: 8px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  color: var(--c-accent);
}
/* Filled = AI, outlined = automation, grey = a person */
.flow-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 7px;
}
.flow-tag {
  padding: 1px 7px 2px;
  border: 1px solid var(--c-accent);
  border-radius: 4px;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--c-accent);
}
.flow-tag--ai { background: var(--c-accent); color: var(--c-bg); }
.flow-tag--human { border-color: var(--c-muted); color: var(--c-secondary); }
.flow-body,
.solved-body {
  font-size: 0.88rem;
  line-height: 1.45;
  color: var(--c-secondary);
}

.solved {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5rem;
  margin: 1.5rem 0 1.25rem;
}
.solved-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--c-text);
  margin-bottom: 4px;
}

.project-stack {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (max-width: 68.75em) {
  .project-intro { gap: 2rem; }
  .project-top { grid-template-columns: 1fr minmax(0, 22rem); column-gap: 2rem; }
  .project-stats { gap: 1.75rem; }
  .flow-step { padding-left: 14px; padding-right: 12px; }
  .solved { gap: 1.75rem; }
}

/* Short windows: tighten so the content clears the logo at the top */
@media (min-width: 48em) and (max-height: 43.75em) {
  .project { padding-bottom: 52px; }
  .project .section-head { margin-bottom: 0.6rem; }
  .project-intro { margin-bottom: 1rem; }
  .project-top { margin-bottom: 1rem; }
  .project-top .section-head { margin-bottom: 0.5rem; }
  .project-top .section-head .text-display { font-size: 2.5rem; }
  .project-video video,
  .project-art { width: 22rem; max-width: 100%; margin-left: auto; }
  .project-link { margin-top: 6px; }
  .flow-step { padding-top: 12px; padding-bottom: 12px; }
  .flow-step + .flow-step::before { top: 20px; }
  .solved { margin: 1rem 0 0.9rem; }
}

/* Beside the video the heading has half the width. After the short-window block, so the smaller size wins */
@media (min-width: 48em) and (max-width: 68.75em) {
  .project-top .section-head .text-display { font-size: 2.25rem; }
}

/* Same query as PHONE_LAYOUT: outside it the section is one fixed screen */
@media print, (max-width: 47.9375em), (max-height: 37.5em), (max-width: 61.25em) and (max-height: 56.1875em) {
  .project {
    height: auto;
    min-height: 100svh;
    overflow: visible;
    display: block;
    padding: clamp(80px, 12vh, 140px) 0;
  }
}

@media (max-width: 47.9375em) {
  .project-top,
  .project-intro,
  .flow,
  .solved { grid-template-columns: 1fr; }
  .project-video,
  .project-aside { grid-column: 1; grid-row: auto; margin-top: 1.5rem; }
  .project-period { display: block; margin: 4px 0 0; }
  .flow-step { padding: 16px 18px 18px; }
  .flow-step + .flow-step {
    border-left: none;
    border-top: 1px solid rgba(255,255,255,0.08);
  }
  .flow-step + .flow-step::before {
    top: -5px;
    left: 20px;
    transform: rotate(135deg);
  }
  .solved { gap: 1.5rem; }
}
</style>
