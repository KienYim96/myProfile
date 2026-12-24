<template>
  <main id="main" tabindex="-1">
    <article class="post">
      <!-- The key from the role this story starts with -->
      <KeyCap name="role-erp" class="post-cap" eager aria-hidden="true" />
      <p class="text-eyebrow">Blog · <time datetime="2026-04-30">April 30, 2026</time></p>
      <h1>From COBOL intern to full-stack: a 7-year journey</h1>

      <p class="lead">
        In 2018 I spent my first internship reading COBOL printouts at an ERP company in Kuala Lumpur. Seven years later
        I'm shipping Vue 3 + Laravel apps for hospitals and trading platforms across Malaysia and Singapore. This is a
        short retrospective on what changed — and what didn't.
      </p>

      <h2>The COBOL summer</h2>
      <p>
        Prestige Atlantic Asia ran on a paper-and-packaging ERP that pre-dated my career by decades. My job was to read
        existing modules, file bug reports, and (on the side) build an Android hybrid app to scan barcodes off printed
        bills.
      </p>
      <p class="lesson">
        <strong>Lesson 1:</strong> legacy code teaches you what <em>not</em> to optimize for. The system worked because
        it was boring — predictable, well-bounded, and changed slowly. New code rarely beats old code on those three
        axes.
      </p>

      <h2>Frontend at agencies</h2>
      <p>
        After graduating from APU, I spent two years at marketing-tech agencies (Space X Tech, then GrowthOps). Different
        brands, same loop: build a site, hit a deadline, ship to production. Vue, WordPress, Laravel, AEM — whatever the
        client used. U-Mobile, Amway, AIA SG.
      </p>
      <p class="lesson">
        <strong>Lesson 2:</strong> speed compounds. If you can ship a clean Vue component in an hour while the next dev
        takes a day, you'll get the most interesting projects.
      </p>

      <h2>Project lead at C-Speed</h2>
      <p>
        A year in, I started leading projects (Spectaclex, NonoSugar, tbhbadminton, FollowMe). Suddenly half my time was
        client calls, scope notes, and managing junior devs.
      </p>
      <p class="lesson">
        <strong>Lesson 3:</strong> technical decisions are 30% of project success. The other 70% is communication,
        scoping, and not letting unclear requirements turn into rework.
      </p>

      <h2>Performance work at Hytech</h2>
      <p>
        Vantage Markets, PuPrime, Ultima Markets — fintech frontends with hard render-time targets. We standardized the
        codebase, tightened the build, and shaved client render time across the board.
      </p>
      <p class="lesson">
        <strong>Lesson 4:</strong> performance work pays back forever. Every millisecond you cut now stays cut for every
        user, every visit.
      </p>

      <h2>Healthcare at Beyondsoft</h2>
      <p>
        Most recently: Tan Tock Seng Hospital, National Gallery SG, National Skin Centre, Changi Travel Circle. Different
        domain, higher stakes, more rigorous scoping. I also got to mentor junior engineers — which forces you to
        actually understand the things you've been doing on autopilot.
      </p>
      <p class="lesson">
        <strong>Lesson 5:</strong> in regulated/sensitive domains, <em>what you don't build</em> matters as much as what
        you do.
      </p>

      <h2>What didn't change</h2>
      <ul>
        <li>I still grep before I refactor.</li>
        <li>I still read code top to bottom before adding to it.</li>
        <li>I still get the most done in 90-minute focus blocks.</li>
      </ul>
      <p>The stack changed (jQuery → Vue 2 → Vue 3 → TypeScript). The job didn't.</p>

      <p class="end">
        <em>Want to talk shop? Find me on the <a :href="`${home}#contact`">contact page</a>.</em>
      </p>
      <p><a :href="home">← Back to the portfolio</a></p>
    </article>
  </main>
</template>

<script setup lang="ts">
const home = usePublicAsset()('/')

const title = 'From COBOL intern to full-stack — a 7-year journey'
const description = 'A short retrospective on going from a COBOL summer internship to shipping Vue + Laravel apps across MY/SG.'
useSeoMeta({
  title: `${title} · Yim Chik Kien`,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'article',
  articlePublishedTime: '2026-04-30'
})
</script>

<style scoped>
.post {
  position: relative; /* above the background glow */
  max-width: 46rem;
  margin: 0 auto;
  padding: clamp(96px, 15vh, 150px) clamp(24px, 5vw, 40px) 96px;
  font-size: 1.125rem;
  line-height: 1.7;
  color: rgba(220, 220, 232, 0.86);
}
.post-cap {
  width: clamp(96px, 16vw, 140px);
  margin: 0 0 20px -10px;
}
h1 {
  margin: 18px 0 32px;
  font-weight: 800;
  font-size: clamp(2.3rem, 6vw, 3.9rem);
  line-height: 1.02;
  letter-spacing: -0.045em;
  color: var(--c-text);
}
h2 {
  margin: 56px 0 14px;
  font-weight: 800;
  font-size: clamp(1.5rem, 3vw, 1.9rem);
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: var(--c-text);
}
p { margin: 0 0 20px; }
strong { color: var(--c-text); font-weight: 600; }
.lead {
  font-size: 1.3rem;
  line-height: 1.6;
  color: var(--c-secondary);
}
.lesson {
  padding: 4px 0 4px 22px;
  border-left: 2px solid var(--c-accent);
}
.lesson strong { color: var(--c-accent); }
ul {
  margin: 0 0 20px;
  padding-left: 1.2em;
  list-style: disc;
}
li { margin-bottom: 8px; }
li::marker { color: var(--c-accent); }
.end {
  margin-top: 56px;
  padding-top: 32px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
a {
  color: var(--c-accent);
  text-underline-offset: 4px;
  text-decoration: underline;
  text-decoration-thickness: 1px;
}
a:hover { color: var(--c-accent-hover); }
</style>
