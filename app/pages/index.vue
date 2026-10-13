<template>
  <main>
    <!-- HERO -->
    <section class="hero">
      <DecorShapes variant="hero" />
      <div class="hero-row container-fluid">
        <!-- Left: text content -->
        <div class="hero-cont">
          <p class="text-eyebrow availability">
            <span class="avail-dot"></span>
            Available · KL &amp; Singapore · Open to remote
          </p>

          <h1 class="text-hero hero-name" data-hero-words data-split="words">
            Yim Chik Kien
          </h1>

          <p class="hero-sub" data-hero-sub>
            Full-Stack Developer<span class="accent">.</span>
          </p>

          <p class="hero-tag" data-hero-tag>
            Vue + Laravel · 5 years shipping web applications for healthcare, fintech, and
            brand-marketing clients across Malaysia &amp; Singapore.
          </p>

          <div class="hero-cta" data-hero-cta>
            <a href="#projects" class="btn-primary">View work</a>
            <a href="#contact" class="btn-ghost">Get in touch</a>
          </div>
        </div>

        <!-- Right: code graphic -->
        <div class="hero-graphic" aria-hidden="true">
          <div class="code-window">
            <div class="code-window-bar">
              <span class="win-dot win-red"></span>
              <span class="win-dot win-yellow"></span>
              <span class="win-dot win-green"></span>
            </div>
            <pre class="code-block"><code><span class="ct">const</span> <span class="cv">developer</span> <span class="co">=</span> {
  <span class="ck">name</span><span class="co">:</span> <span class="cs">'Yim Chik Kien'</span><span class="cp">,</span>
  <span class="ck">role</span><span class="co">:</span> <span class="cs">'Full-Stack Developer'</span><span class="cp">,</span>
  <span class="ck">stack</span><span class="co">:</span> [
    <span class="cs">'Vue.js'</span><span class="cp">,</span> <span class="cs">'Laravel'</span><span class="cp">,</span>
    <span class="cs">'TypeScript'</span><span class="cp">,</span> <span class="cs">'MySQL'</span>
  ]<span class="cp">,</span>
  <span class="ck">experience</span><span class="co">:</span> <span class="cn">5</span><span class="cp">,</span> <span class="cc">// years</span>
  <span class="ck">projects</span><span class="co">:</span> <span class="cn">14</span><span class="cp">,</span>
  <span class="ck">locations</span><span class="co">:</span> [<span class="cs">'KL'</span><span class="cp">,</span> <span class="cs">'Singapore'</span>]<span class="cp">,</span>
  <span class="ck">open</span><span class="co">:</span> <span class="cn">true</span>
}<span class="cp">;</span>

<span class="ct">async function</span> <span class="cv">build</span>(<span class="ck">idea</span>) {
  <span class="ct">const</span> <span class="cv">result</span> <span class="co">=</span> <span class="ct">await</span> ship(idea)<span class="cp">;</span>
  <span class="ct">return</span> result<span class="cp">;</span>
}</code></pre>
            <div class="code-cursor"></div>
          </div>
        </div>
      </div>

      <div class="scroll-hint">
        <span>Scroll</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
      </div>
    </section>

    <!-- ABOUT -->
    <section id="about" class="section">
      <DecorShapes variant="about" />
      <div class="container-fluid">
        <div class="section-head">
          <p class="text-eyebrow" data-reveal>01 · About</p>
          <h2 class="text-display" data-section-heading data-split="words">
            Building software that matters
          </h2>
        </div>

        <div class="about-grid">
          <div class="about-copy" data-reveal>
            <p>
              Full-Stack Developer specialising in <strong>Vue + Laravel</strong>, with 5 years
              of hands-on delivery across healthcare, fintech, telco, and brand-marketing.
              Contributed to 14+ projects for clients including Tan Tock Seng Hospital,
              Vantage Markets, U-Mobile, and AIA Singapore — working end-to-end from
              requirements to production.
            </p>
          </div>

          <div class="stats" data-reveal-group>
            <div class="stat" data-reveal-item>
              <span class="stat-num" data-counter="5" data-suffix="+">0+</span>
              <span class="stat-label">Years exp.</span>
            </div>
            <div class="stat" data-reveal-item>
              <span class="stat-num" data-counter="14" data-suffix="+">0+</span>
              <span class="stat-label">Projects</span>
            </div>
            <div class="stat" data-reveal-item>
              <span class="stat-num" data-counter="5" data-suffix="">0</span>
              <span class="stat-label">Industries</span>
            </div>
            <div class="stat" data-reveal-item>
              <span class="stat-num" data-counter="2" data-suffix="">0</span>
              <span class="stat-label">Countries</span>
            </div>
          </div>
        </div>

        <div class="about-meta" data-reveal>
          <div>
            <p class="meta-label">Languages</p>
            <p class="meta-value">Chinese · Cantonese · English · Malay</p>
          </div>
          <div>
            <p class="meta-label">Certifications</p>
            <p class="meta-value">Scrum Fundamentals · Six Sigma Yellow Belt · Digital Marketing Fundamentals</p>
          </div>
          <div>
            <p class="meta-label">Education</p>
            <p class="meta-value">BSc Software Engineering · Asia Pacific University (APU), KL</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SKILLS -->
    <section id="skills" class="section">
      <DecorShapes variant="skills" />
      <div class="container-fluid">
        <div class="section-head">
          <p class="text-eyebrow" data-reveal>02 · Skills</p>
          <h2 class="text-display" data-section-heading data-split="words">
            The stack
          </h2>
        </div>

        <div class="skill-grid" data-reveal-group>
          <div class="skill-cat" data-reveal-item>
            <p class="cat-label">Frontend</p>
            <ul>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/vuedotjs.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">Vue.js</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/typescript.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">TypeScript</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/tailwindcss.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">Tailwind CSS</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/nuxtdotjs.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">Nuxt</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/javascript.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">JavaScript</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/html5.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">HTML5 / CSS3</li>
            </ul>
          </div>
          <div class="skill-cat" data-reveal-item>
            <p class="cat-label">Backend</p>
            <ul>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/laravel.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">Laravel</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/php.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">PHP</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/mysql.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">MySQL</li>
              <li>REST APIs</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/sqlite.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">SQLite</li>
              <li>SQL</li>
            </ul>
          </div>
          <div class="skill-cat" data-reveal-item>
            <p class="cat-label">CMS &amp; Tools</p>
            <ul>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/wordpress.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">WordPress</li>
              <li>Adobe Experience Manager</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/webpack.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">Webpack</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/git.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">Git / Bitbucket</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/jira.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">Jira</li>
            </ul>
          </div>
          <div class="skill-cat" data-reveal-item>
            <p class="cat-label">Design &amp; UX</p>
            <ul>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/figma.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">Figma</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/adobexd.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">Adobe XD</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/css3.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">Responsive Design</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/framer.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">UX / UI</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/adobephotoshop.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">Photoshop</li>
            </ul>
          </div>
          <div class="skill-cat" data-reveal-item>
            <p class="cat-label">Process</p>
            <ul>
              <li>Agile / Scrum</li>
              <li>Requirement Engineering</li>
              <li>System Analysis &amp; Design</li>
              <li>QA &amp; Testing</li>
            </ul>
          </div>
          <div class="skill-cat" data-reveal-item>
            <p class="cat-label">AI &amp; Automation</p>
            <ul>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/anthropic.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">Claude / Claude Code</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/googlegemini.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">Gemini</li>
              <li>Prompt Engineering</li>
              <li>Context Engineering</li>
              <li>AI Agent Harness</li>
              <li><img class="tech-ic" src="https://api.iconify.design/simple-icons/n8n.svg?color=%23c8c8d2" alt="" loading="lazy" width="16" height="16">n8n Workflows</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- EXPERIENCE — horizontal scroll -->
    <section id="projects" class="section-horizontal">
      <DecorShapes variant="projects" />
      <!-- Heading sits as absolute overlay — does not scroll with cards -->
      <div class="container-fluid h-head">
        <p class="text-eyebrow" data-reveal>03 · Experience</p>
        <h2 class="text-display" data-section-heading data-split="words">
          Selected work
        </h2>
        <p class="h-hint">Scroll →</p>
      </div>

      <div class="timeline horizontal-track" data-reveal-group>
          <article class="role" data-reveal-item>
            <img class="role-logo" src="/logos/beyondsoft.png" alt="Beyondsoft" loading="lazy" />
            <p class="role-period">Jan 2024 — Apr 2025</p>
            <h3 class="role-org">Beyondsoft</h3>
            <p class="role-title">Senior Software Engineer · Healthcare &amp; Public Sector</p>
            <p class="role-body">
              Built clinical web modules and resolved critical production bugs for
              <strong>Tan Tock Seng Hospital</strong>. Scoped and delivered a custom solution
              for <strong>National Gallery Singapore</strong> end-to-end. Led technical
              feasibility for <strong>Changi Travel Circle</strong>; shipped features for
              <strong>National Skin Centre</strong>; delivered a client-facing web solution for
              <strong>Direct Funeral Services</strong>.
            </p>
            <p class="role-stack">Vue.js · Laravel · MySQL · Healthcare</p>
          </article>

          <article class="role" data-reveal-item>
            <img class="role-logo" src="/logos/hytech.svg" alt="Hytech" loading="lazy" />
            <p class="role-period">May 2023 — Dec 2023</p>
            <h3 class="role-org">Hytech</h3>
            <p class="role-title">Software Engineer · Fintech</p>
            <p class="role-body">
              Standardised Vue.js/TypeScript frontend architecture across three forex
              trading platforms (<strong>Vantage Markets, PuPrime, Ultima Markets</strong>),
              cutting page-load time and delivering a shared component library adopted
              across the engineering team.
            </p>
            <p class="role-stack">Vue.js · TypeScript · Performance · Fintech</p>
          </article>

          <article class="role" data-reveal-item>
            <img class="role-logo" src="/logos/cspeed.png" alt="C-Speed" loading="lazy" />
            <p class="role-period">May 2022 — May 2023</p>
            <h3 class="role-org">C-Speed</h3>
            <p class="role-title">Full-Stack Developer &amp; Project Manager</p>
            <p class="role-body">
              Led delivery of 4 client products (<strong>Spectaclex, NonoSugar,
              tbhbadminton, FollowMe</strong>) as developer and PM — owning requirements,
              sprint planning, and client handover end-to-end. Managed cross-functional
              teams across design, dev, and QA.
            </p>
            <p class="role-stack">Vue.js · Laravel · Project Management</p>
          </article>

          <article class="role" data-reveal-item>
            <img class="role-logo" src="/logos/growthops.png" alt="GrowthOps" loading="lazy" />
            <p class="role-period">Sep 2021 — May 2022</p>
            <h3 class="role-org">GrowthOps</h3>
            <p class="role-title">Frontend Web Developer · Brand &amp; Marketing</p>
            <p class="role-body">
              Built AEM-based campaign pages and Vue components for
              <strong>U-Mobile, Amway, AIA Singapore</strong>. Implemented Adobe
              Analytics tracking, hardened frontend security, and improved page
              performance across three major brand clients.
            </p>
            <p class="role-stack">Vue.js · AEM · Adobe Analytics</p>
          </article>

          <article class="role" data-reveal-item>
            <p class="role-period">Jan 2020 — Aug 2021</p>
            <h3 class="role-org">Space X Tech</h3>
            <p class="role-title">Frontend Web Developer · Web &amp; CMS</p>
            <p class="role-body">
              Delivered 10+ corporate and client websites using WordPress, Vue, and
              Laravel. Built an internal digital asset management system from scratch.
              Owned site architecture, navigation, and performance.
            </p>
            <p class="role-stack">Vue.js · WordPress · Laravel · CMS</p>
          </article>

          <article class="role" data-reveal-item>
            <img class="role-logo" src="/logos/prestige.png" alt="Prestige Atlantic Asia" loading="lazy" />
            <p class="role-period">Jul 2018 — Sep 2018</p>
            <h3 class="role-org">Prestige Atlantic Asia</h3>
            <p class="role-title">R&amp;D Intern</p>
            <p class="role-body">
              Debugged production COBOL-based ERP for paper &amp; packaging manufacturing.
              Prototyped an Android barcode-scanning app to automate invoice processing.
            </p>
            <p class="role-stack">COBOL · Android · ERP</p>
          </article>
        </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" class="section">
      <ParticleGlobe />
      <DecorShapes variant="contact" />
      <div class="container-fluid">
        <div class="section-head">
          <p class="text-eyebrow" data-reveal>04 · Contact</p>
          <h2 class="text-display" data-section-heading data-split="words">
            Let's work together
          </h2>
        </div>

        <div class="contact-grid" data-reveal-group>
          <a class="contact-card" href="mailto:kienyim@gmail.com" data-reveal-item>
            <p class="cc-label">Email</p>
            <p class="cc-value">kienyim@gmail.com</p>
          </a>
          <div class="contact-card" data-reveal-item>
            <p class="cc-label">Location</p>
            <p class="cc-value">Kuala Lumpur, Malaysia</p>
          </div>
          <a class="contact-card" href="https://github.com/kienyim" target="_blank" rel="noopener" data-reveal-item>
            <p class="cc-label">GitHub</p>
            <p class="cc-value">github.com/kienyim</p>
          </a>
          <a class="contact-card" href="#" target="_blank" rel="noopener" data-reveal-item>
            <p class="cc-label">LinkedIn</p>
            <p class="cc-value muted">Add LinkedIn URL</p>
          </a>
        </div>

        <p class="contact-note" data-reveal>
          For a quick intro: please mention the company, the rough scope, and how
          you'd like to take the conversation forward. I'll respond within a couple
          of working days.
        </p>

        <a href="mailto:kienyim@gmail.com" class="contact-cta" data-reveal>
          Send a message
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
    </section>

    <footer class="footer">
      <div class="container-fluid footer-inner">
        <span>© Yim Chik Kien</span>
        <span class="muted">Built with Nuxt · Tailwind · GSAP</span>
      </div>
    </footer>
  </main>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  padding: 12vh 0 6vh;
}

/* Two-column hero row */
.hero-row {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4rem;
  width: 100%;
}
@media (max-width: 767px) {
  .hero-row { flex-direction: column-reverse; gap: 2rem; }
  .hero-graphic { padding-right: 0; max-width: 100%; }
  .code-window { max-width: 100%; font-size: 0.7rem; }
  .hero-cont { flex: none; width: 100%; max-width: 100%; }
}

.hero-cont {
  flex: 0 0 50%;
  max-width: 550px;
}

.hero-graphic {
  flex: 1 1 50%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-right: clamp(0px, 4vw, 60px);
}

/* Code window graphic */
.code-window {
  width: 100%;
  max-width: 460px;
  background: #0d0d0f;
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04);
  position: relative;
  animation: codeFloat 6s ease-in-out infinite;
}
@keyframes codeFloat {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-12px); }
}

.code-window-bar {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 12px 16px;
  background: rgba(255,255,255,0.03);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.win-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
}
.win-red    { background: #ff5f57; }
.win-yellow { background: #febc2e; }
.win-green  { background: #28c840; }

.code-block {
  margin: 0;
  padding: 24px 28px 28px;
  font-family: 'JetBrains Mono', monospace;
  font-size: clamp(0.72rem, 1.1vw, 0.85rem);
  line-height: 1.75;
  color: #c8c8d2;
  overflow-x: auto;
  white-space: pre;
  tab-size: 2;
}
.code-block code { display: block; }

/* Syntax token colours */
.ct { color: #c792ea; }  /* keyword / const / async */
.cv { color: #82aaff; }  /* variable name / function name */
.co { color: #89ddff; }  /* operator */
.ck { color: #f07178; }  /* object key */
.cs { color: #c3e88d; }  /* string */
.cn { color: #f78c6c; }  /* number / boolean */
.cp { color: #89ddff; }  /* punctuation */
.cc { color: #546e7a; font-style: italic; }  /* comment */

/* Blinking cursor */
.code-cursor {
  position: absolute;
  bottom: 26px;
  left: 28px;
  width: 8px;
  height: 1.1em;
  background: #f4a949;
  border-radius: 1px;
  opacity: 0.85;
  animation: blink 1.1s step-end infinite;
  margin-left: calc(10ch);
}
@keyframes blink {
  0%, 100% { opacity: 0.85; }
  50%       { opacity: 0; }
}
.availability {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 36px;
  color: #9ae17b;
}
.availability::before { content: none; }
.avail-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 0 2px rgba(74,222,128,0.25);
  animation: avail 2.2s ease-in-out infinite;
}
@keyframes avail {
  0%, 100% { box-shadow: 0 0 0 2px rgba(74,222,128,0.25); }
  50%       { box-shadow: 0 0 0 6px rgba(74,222,128,0.04); }
}

.hero-name { margin: 0 0 0.2em; }

.hero-sub {
  font-family: 'Source Sans Pro', sans-serif;
  font-size: clamp(1.4rem, 4vw, 2.6rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: #c8c8d2;
  margin: 0 0 1.5rem;
}
.accent { color: #f4a949; }

.hero-tag {
  font-size: clamp(1rem, 1.4vw, 1.15rem);
  line-height: 1.65;
  max-width: 560px;
  color: rgba(220,220,232,0.78);
  margin: 0 0 2.5rem;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.btn-primary, .btn-ghost {
  display: inline-flex;
  align-items: center;
  padding: 14px 28px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none;
  letter-spacing: 0.02em;
  transition: all 0.25s ease;
}
.btn-primary {
  background: #f4a949;
  color: #141416;
}
.btn-primary:hover {
  background: #fbbf6b;
  transform: translateY(-2px);
}
.btn-ghost {
  background: rgba(255,255,255,0.04);
  color: #f0f8ff;
  border: 1px solid rgba(255,255,255,0.1);
}
.btn-ghost:hover {
  border-color: rgba(244,169,73,0.4);
  background: rgba(244,169,73,0.05);
  transform: translateY(-2px);
}

.scroll-hint {
  position: absolute;
  bottom: 36px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.65rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: #8a8a92;
  animation: scrollHint 2.4s ease-in-out infinite;
}
@keyframes scrollHint {
  0%, 100% { transform: translate(-50%, 0); opacity: 0.5; }
  50%       { transform: translate(-50%, 8px); opacity: 1; }
}

/* Vertical snap sections */
.hero,
#about,
#skills {
  height: 100vh;
  overflow: hidden;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
#skills .container-fluid { width: 100%; }
#skills .section-head { margin-bottom: 1.5rem; }
#skills .section-head .text-display { font-size: clamp(2rem, 5vw, 3.5rem); }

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
  max-width: 640px;
  padding-left: clamp(16px, 3vw, 40px);
  padding-right: clamp(24px, 5vw, 64px);
}
#contact .section-head { margin-bottom: 1.5rem; }

@media (max-width: 768px) {
  #contact .container-fluid {
    margin-left: 0;
    width: 100%;
    max-width: 100%;
  }
}

/* Projects: native horizontal scroll-snap, no CSS vertical snap (JS handles it) */
#projects {
  height: 100vh;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  scrollbar-width: none;
  -ms-overflow-style: none;
  position: relative;
}
#projects::-webkit-scrollbar { display: none; }

.footer { scroll-snap-align: none; }

.section-head { margin-bottom: 4rem; }
.section-head .text-eyebrow { display: block; margin-bottom: 22px; }

.about-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 5rem;
  align-items: start;
  margin-bottom: 4rem;
}
.about-copy p {
  font-size: 1rem;
  line-height: 1.65;
  letter-spacing: 0.06em;
  font-weight: 300;
  color: rgba(240,248,255,0.7);
}
@media (min-width: 992px) { .about-copy p { font-size: 1.25rem; } }
.about-copy strong {
  color: #f0f8ff;
  font-weight: 600;
}

.stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}
.stat {
  border-top: 1px solid rgba(255,255,255,0.08);
  padding-top: 18px;
  transition: border-top-color 0.3s ease;
}
.stat:hover { border-top-color: #f4a949; }
.stat-num {
  display: block;
  font-family: 'Source Sans Pro', sans-serif;
  font-size: clamp(2.4rem, 5vw, 3.5rem);
  font-weight: 800;
  color: #f4a949;
  line-height: 1;
  letter-spacing: -0.04em;
  margin-bottom: 8px;
}
.stat-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #8a8a92;
}

.about-meta {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.5rem;
  padding-top: 3rem;
  border-top: 1px solid rgba(255,255,255,0.06);
}
.meta-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.65rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #8a8a92;
  margin-bottom: 8px;
}
.meta-value {
  font-size: 0.95rem;
  line-height: 1.5;
  color: #c8c8d2;
}

.skill-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.06);
}
@media (max-width: 980px) {
  .skill-grid { grid-template-columns: repeat(2, 1fr); }
}
.skill-cat {
  background: #141416;
  padding: 18px 22px;
  transition: background 0.3s ease;
}
.skill-cat:hover { background: #141414; }
.cat-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.6rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #f4a949;
  margin-bottom: 10px;
}
.skill-cat ul { list-style: none; margin: 0; padding: 0; }
.skill-cat li {
  padding: 5px 0;
  font-size: 0.85rem;
  color: #c8c8d2;
  border-bottom: 1px solid rgba(255,255,255,0.04);
  transition: color 0.2s ease, padding-left 0.2s ease;
}
.skill-cat li:last-child { border-bottom: none; }
.skill-cat li:hover {
  color: #f4a949;
  padding-left: 6px;
}
.tech-ic {
  display: inline-block;
  width: 16px;
  height: 16px;
  margin-right: 9px;
  vertical-align: -2px;
  opacity: 0.75;
  transition: opacity 0.2s ease;
}
.skill-cat li:hover .tech-ic { opacity: 1; }

.timeline { display: flex; flex-direction: column; }
.role {
  padding: 38px 0;
  border-top: 1px solid rgba(255,255,255,0.08);
  transition: padding-left 0.4s ease, border-top-color 0.4s ease;
}
.role:last-child { border-bottom: 1px solid rgba(255,255,255,0.08); }
.role:hover {
  padding-left: 24px;
  border-top-color: #f4a949;
}
.role-logo {
  display: block;
  height: 36px;
  width: auto;
  max-width: 180px;
  object-fit: contain;
  object-position: left;
  margin-bottom: 16px;
  opacity: 0.9;
  filter: brightness(0) invert(1);
  image-rendering: -webkit-optimize-contrast;
  image-rendering: crisp-edges;
}
/* Prestige — show in original colors, no filter */
.role-logo[alt="Prestige Atlantic Asia"] {
  filter: none;
  opacity: 1;
}
/* Square logos need centered fit */
.role-logo[alt="C-Speed"] {
  height: 32px;
  width: 32px;
  object-position: center;
}
.role-period {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #f4a949;
  margin-bottom: 12px;
}
.role-org {
  font-family: 'Source Sans Pro', sans-serif;
  font-size: clamp(1.6rem, 3vw, 2.4rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  margin: 0 0 4px;
  color: #f0f8ff;
}
.role-title {
  font-size: 1rem;
  color: #8a8a92;
  margin: 0 0 16px;
  font-style: italic;
}
.role-body {
  font-size: 1rem;
  line-height: 1.65;
  color: rgba(220,220,232,0.82);
  max-width: 780px;
  margin: 0 0 14px;
}
.role-body strong { color: #f0f8ff; font-weight: 600; }
.role-stack {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  color: #8a8a92;
  letter-spacing: 0.05em;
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
  font-size: 0.65rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #8a8a92;
  margin-bottom: 8px;
}
.cc-value {
  font-size: 1.05rem;
  color: #f0f8ff;
}
.muted { color: #8a8a92; }

.contact-note {
  max-width: 640px;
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
  background: #f4a949;
  color: #141416;
  font-weight: 700;
  font-size: 0.95rem;
  border-radius: 999px;
  text-decoration: none;
  transition: background 0.25s ease, transform 0.25s ease;
}
.contact-cta:hover {
  background: #fbbf6b;
  transform: translateY(-2px);
}
.contact-cta svg {
  transition: transform 0.25s ease;
}
.contact-cta:hover svg {
  transform: translateX(4px);
}

/* kept for reference — removed from template */
.huge-email {
  display: none;
  font-family: 'Source Sans Pro', sans-serif;
  font-weight: 900;
  font-size: clamp(1.4rem, 3.5vw, 3.2rem);
  letter-spacing: -0.04em;
  line-height: 1;
  color: #f4a949;
  text-decoration: none;
  word-break: break-all;
  margin-top: 2rem;
  transition: opacity 0.3s ease;
}
.huge-email:hover { opacity: 0.85; }
.huge-email .at { color: rgba(244,169,73,0.6); }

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
  color: #8a8a92;
}

/* ============ HORIZONTAL SCROLL — Experience section ============ */
.section-horizontal {
  height: 100vh;
  padding: 0;
  overflow-x: auto;
  overflow-y: hidden;
  position: relative;
}
.h-head {
  position: absolute;
  top: clamp(40px, 8vh, 80px);
  left: 0;
  right: 0;
  z-index: 10;
  pointer-events: none;
  padding: 0 clamp(24px, 5vw, 64px);
  margin-bottom: 0;
}
.h-head .text-display { margin: 0; }
.h-hint {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: #f4a949;
  margin-top: 24px;
  animation: nudgeRight 2s ease-in-out infinite;
}
@keyframes nudgeRight {
  0%, 100% { transform: translateX(0); opacity: 0.8; }
  50%       { transform: translateX(10px); opacity: 1; }
}

.timeline.horizontal-track {
  display: flex;
  flex-direction: row;
  gap: 0;
  padding: 0;
  width: max-content;
  height: 100%;
}

.timeline.horizontal-track .role {
  flex: 0 0 100vw;
  width: 100vw;
  height: 100%;
  padding: clamp(140px, 22vh, 200px) clamp(48px, 8vw, 120px) clamp(60px, 8vh, 100px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: transparent;
  border: none;
  border-left: 1px solid rgba(255,255,255,0.06);
  border-radius: 0;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  transition: border-color 0.3s ease;
}
.timeline.horizontal-track .role:first-child { border-left: none; }
.timeline.horizontal-track .role:hover {
  border-color: rgba(244,169,73,0.3);
}
.timeline.horizontal-track .role-body {
  max-width: 680px;
}

@media (max-width: 800px) {
  .about-grid { grid-template-columns: 1fr; gap: 3rem; }
  .about-meta { grid-template-columns: 1fr; gap: 1.75rem; }
  .stats { grid-template-columns: 1fr 1fr; }
  .skill-grid { grid-template-columns: 1fr; }
  .contact-grid { grid-template-columns: 1fr; }
  .footer-inner { flex-direction: column; gap: 10px; }
  .role:hover { padding-left: 0; }

  /* Horizontal section → vertical stack on mobile */
  .section-horizontal {
    height: auto !important;
    overflow: visible !important;
    scroll-snap-align: none;
    padding: clamp(80px, 14vh, 180px) 0;
  }
  #projects {
    height: auto !important;
    overflow: visible !important;
    scroll-snap-type: none;
    scroll-snap-align: none;
  }
  .timeline.horizontal-track {
    flex-direction: column;
    width: 100%;
    padding: 0 clamp(24px, 5vw, 64px);
    gap: 0;
  }
  .timeline.horizontal-track .role {
    flex: 1 1 auto;
    width: 100%;
    height: auto;
    background: transparent;
    border: none;
    border-top: 1px solid rgba(255,255,255,0.08);
    border-radius: 0;
    padding: 30px 0;
    scroll-snap-align: none;
  }
  .timeline.horizontal-track .role:last-child {
    margin-right: 0;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }
  .h-hint { display: none; }
  .h-head { position: static; padding: 0 clamp(24px, 5vw, 64px); margin-bottom: 2rem; }
}

@media (max-width: 767px) {
  /* Disable section snap on mobile — janky with dynamic browser chrome */
  .hero,
  #about,
  #skills,
  #contact {
    height: auto;
    min-height: 100svh;
    overflow: visible;
    scroll-snap-align: none;
    scroll-snap-stop: unset;
    display: block;
    padding: clamp(80px, 12vh, 140px) 0;
  }

  /* Contact: full-width, globe as subtle background */
  #contact {
    padding-bottom: clamp(60px, 10vh, 100px);
  }
  #contact .container-fluid {
    margin-left: 0;
    width: 100%;
    max-width: 100%;
    padding-left: clamp(24px, 5vw, 48px);
    padding-right: clamp(24px, 5vw, 48px);
  }
  #contact .section-head { margin-bottom: 1.5rem; }

  /* Hero: hide code window on very small screens to save space */
  .hero-graphic { display: none; }
  .hero { min-height: 100svh; padding: 12vh 0 6vh; }
  .hero-row { flex-direction: column; gap: 0; }
  .hero-cont { width: 100%; max-width: 100%; }
}
</style>
