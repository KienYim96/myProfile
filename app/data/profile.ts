import type { MetaItem, Profile, Project, Role, SkillGroup, Stat } from '~/types/profile'

// Single source of truth for site content (mirrors Kien_CV2025_May.pdf).
// TODO(owner): add the most recent role (after Apr 2025) at the top of `roles`.

export const profile: Profile = {
  name: 'Yim Chik Kien',
  role: 'Full-Stack Developer',
  tagline:
    'Vue + Laravel · {years} years shipping web applications for healthcare, fintech, and brand-marketing clients across Malaysia & Singapore.',
  availability: 'Available · KL & Singapore · Open to remote',
  location: 'Kuala Lumpur, Malaysia',
  locations: ['KL', 'Singapore'],
  email: 'kienyim@gmail.com',
  github: 'https://github.com/yimchikkien',
  linkedin: '',
  stack: ['Vue.js', 'Laravel', 'TypeScript', 'MySQL'],
  careerStart: '2020-01',
  projectCount: 14
}

/** Whole years since `profile.careerStart` */
export function yearsOfExperience(now = new Date()): number {
  const [y, m] = profile.careerStart.split('-').map(Number)
  const months = (now.getFullYear() - y!) * 12 + (now.getMonth() + 1 - m!)
  return Math.floor(months / 12)
}

/** Replace `{years}` / `{projects}` placeholders in content strings */
export function fill(text: string): string {
  return text
    .replace(/\{years\}/g, String(yearsOfExperience()))
    .replace(/\{projects\}/g, String(profile.projectCount))
}

export const about =
  'Full-Stack Developer specialising in **Vue + Laravel**, with {years} years of hands-on delivery across **healthcare, fintech, telco, and brand-marketing**. Contributed to {projects}+ projects for clients including Tan Tock Seng Hospital, Vantage Markets, U-Mobile, and AIA Singapore — working end-to-end from requirements to production.'

export const stats = (): Stat[] => [
  { value: yearsOfExperience(), suffix: '+', label: 'Years exp.' },
  { value: profile.projectCount, suffix: '+', label: 'Projects' },
  { value: 5, suffix: '', label: 'Industries' },
  { value: 2, suffix: '', label: 'Countries' }
]

export const meta: MetaItem[] = [
  { label: 'Languages', value: 'Chinese · Cantonese · English · Malay' },
  { label: 'Certifications', value: 'Scrum Fundamentals · Six Sigma Yellow Belt · Digital Marketing Fundamentals' },
  { label: 'Education', value: 'Bachelor in IT (Software Engineering) · Asia Pacific University (APU), KL' }
]

export const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend',
    items: [
      { name: 'Vue.js', icon: 'simple-icons:vuedotjs' },
      { name: 'TypeScript', icon: 'simple-icons:typescript' },
      { name: 'Tailwind CSS', icon: 'simple-icons:tailwindcss' },
      { name: 'Nuxt', icon: 'simple-icons:nuxtdotjs' },
      { name: 'JavaScript', icon: 'simple-icons:javascript' },
      { name: 'HTML5 / CSS3', icon: 'simple-icons:html5' }
    ]
  },
  {
    label: 'Backend',
    items: [
      { name: 'Laravel', icon: 'simple-icons:laravel' },
      { name: 'PHP', icon: 'simple-icons:php' },
      { name: 'MySQL', icon: 'simple-icons:mysql' },
      { name: 'REST APIs' },
      { name: 'SQLite', icon: 'simple-icons:sqlite' },
      { name: 'SQL' }
    ]
  },
  {
    label: 'CMS & Tools',
    items: [
      { name: 'WordPress', icon: 'simple-icons:wordpress' },
      { name: 'Adobe Experience Manager', icon: 'simple-icons:adobe' },
      { name: 'Webpack', icon: 'simple-icons:webpack' },
      { name: 'Git / Bitbucket', icon: 'simple-icons:git' },
      { name: 'Jira', icon: 'simple-icons:jira' }
    ]
  },
  {
    label: 'Design & UX',
    items: [
      { name: 'Figma', icon: 'simple-icons:figma' },
      { name: 'Adobe XD', icon: 'simple-icons:adobexd' },
      { name: 'Responsive Design', icon: 'simple-icons:css3' },
      { name: 'UX / UI', icon: 'simple-icons:framer' },
      { name: 'Photoshop', icon: 'simple-icons:adobephotoshop' }
    ]
  },
  {
    label: 'Process',
    items: [
      { name: 'Agile / Scrum' },
      { name: 'Requirement Engineering' },
      { name: 'System Analysis & Design' },
      { name: 'QA & Testing' }
    ]
  },
  {
    label: 'AI & Automation',
    wide: true,
    // Shown three per row: tools, building blocks, prompting, media
    items: [
      { name: 'Claude / Claude Code', icon: 'simple-icons:anthropic' },
      { name: 'Gemini API', icon: 'simple-icons:googlegemini' },
      { name: 'MCP Integration', icon: 'simple-icons:modelcontextprotocol' },
      { name: 'n8n AI Workflows', icon: 'simple-icons:n8n' },
      { name: 'AI Agents' },
      { name: 'LLM API Integration' },
      { name: 'Prompt Engineering' },
      { name: 'Context Engineering' },
      { name: 'Structured Output' },
      { name: 'AI Image Generation' },
      { name: 'Text-to-Speech & Whisper' },
      { name: 'AI Video Automation' }
    ]
  }
]

// Not from the CV: checked against the pipeline's code and run history.
// 149 YouTube uploads were recorded between Jun and Dec 2026.
export const projects: Project[] = [{
  id: 'kudenz',
  navLabel: 'Kudenz',
  kind: 'Personal project',
  name: 'Kudenz, an AI-written article site',
  headline: 'AI writes, automation ships',
  period: '2025 — Present',
  summary:
    'Kudenz starts itself at midnight. AI plans each article, writes it, and makes the cover. Automation links the steps. I built the **n8n workflows** for planning and covers. A teammate built the **Laravel** app.',
  link: { label: '300+ articles on kudenz.com', href: 'https://kudenz.com' },
  video: {
    src: '/kudenz-intro.mp4',
    poster: '/kudenz-intro.jpg',
    label: 'Kudenz intro: how AI and automation take an article from idea to live page. 40 seconds, no sound.'
  },
  steps: [
    { title: 'Plan', tags: ['AI', 'Automation'], body: 'At midnight the app calls n8n, which asks Gemini for a topic, tone, and audience.' },
    { title: 'Write', tags: ['AI', 'Automation'], body: 'AI writes in four passes. Laravel jobs run each pass and start the next.' },
    { title: 'Illustrate', tags: ['AI', 'Automation'], body: 'A second n8n workflow writes the prompt, makes the cover, and uploads it.' },
    { title: 'Review', tags: ['Human'], body: 'Any draft can be edited, published, or rejected in the admin.' },
    { title: 'Publish', tags: ['Automation'], body: 'A daily job puts the next ready draft live at 10:00.' }
  ],
  challenges: [
    {
      title: 'Plans the app can trust',
      body: 'The planning agent answers in a fixed JSON format, and the app checks the values before any writing starts.'
    },
    {
      title: 'Staying under the rate limit',
      body: 'When Gemini made the images, I added random waits between requests to stay under its per-minute limit.'
    },
    {
      title: 'One run, two images',
      body: 'Each run makes a wide cover and a thumbnail, converts them, and uploads both to the app.'
    }
  ],
  stack: ['n8n', 'Gemini', 'FLUX', 'Laravel', 'Filament', 'REST API']
}, {
  id: 'video-pipeline',
  navLabel: 'Videos',
  kind: 'Project',
  name: 'AI article-to-video pipeline',
  headline: 'Articles in, videos out',
  period: 'Jun 2026 — Present',
  summary:
    'Turns **Kudenz** articles into narrated short videos, then schedules them on **YouTube, Facebook, and Instagram**. I built the automation around **MoneyPrinterTurbo**, an open-source video generator.',
  art: '/graphics/article-to-video.webp',
  stats: [
    { value: 140, suffix: '+', label: 'Videos sent to YouTube' },
    { value: 3, suffix: '', label: 'Platforms' }
  ],
  steps: [
    { title: 'Script', tags: ['AI'], body: 'An LLM rewrites the article as a one-minute script, sized to the speaking pace.' },
    { title: 'Voice', tags: ['AI'], body: 'Text-to-speech narrates it in the voice set for that author profile.' },
    { title: 'Video', tags: ['Automation'], body: 'MoneyPrinterTurbo combines stock footage, narration, and captions.' },
    { title: 'Handoff', tags: ['Automation'], body: 'The video goes to Google Drive, and a webhook starts the n8n workflow.' },
    { title: 'Publish', tags: ['Automation'], body: 'n8n uploads to YouTube and Facebook, then queues the Instagram posts.' }
  ],
  challenges: [
    {
      title: 'Captions that match the voice',
      body: 'Estimated caption times drifted from the narration, so I take the timing from Whisper instead.'
    },
    {
      title: 'Scheduling on Instagram',
      body: 'Its API has no scheduling, so I built a queue in n8n that publishes each post when it is due.'
    },
    {
      title: 'Control during a run',
      body: 'A small web page starts, pauses, and resumes runs, and can repost a video to chosen platforms.'
    }
  ],
  stack: ['Python', 'n8n', 'Gemini', 'Whisper', 'Docker', 'Google Drive API']
}]

export const roles: Role[] = [
  {
    org: 'Beyondsoft',
    art: 'role-healthcare',
    logo: '/logos/beyondsoft.png',
    period: 'Jan 2024 — Apr 2025',
    title: 'Senior Software Engineer · Healthcare & Public Sector',
    body:
      'Built clinical web modules and resolved critical production bugs for **Tan Tock Seng Hospital**. Scoped and delivered a custom solution for **National Gallery Singapore** end-to-end. Led technical feasibility for **Changi Travel Circle**; shipped features for **National Skin Centre**; delivered a client-facing web solution for **Direct Funeral Services**.',
    stack: ['Vue.js', 'Laravel', 'MySQL', 'Healthcare']
  },
  {
    org: 'Hytech',
    art: 'role-fintech',
    logo: '/logos/hytech.svg',
    period: 'May 2023 — Dec 2023',
    title: 'Software Engineer · Fintech',
    body:
      'Standardised Vue.js/TypeScript frontend architecture across three forex trading platforms (**Vantage Markets, PuPrime, Ultima Markets**), cutting page-load time and delivering a shared component library adopted across the engineering team.',
    stack: ['Vue.js', 'TypeScript', 'Performance', 'Fintech']
  },
  {
    org: 'C-Speed',
    art: 'role-delivery',
    logo: '/logos/cspeed.png',
    logoSquare: true,
    period: 'May 2022 — May 2023',
    title: 'Full-Stack Developer & Project Manager',
    body:
      'Led delivery of 4 client products (**Spectaclex, NonoSugar, tbhbadminton, FollowMe**) as developer and PM — owning requirements, sprint planning, and client handover end-to-end. Managed cross-functional teams across design, dev, and QA.',
    stack: ['Vue.js', 'Laravel', 'Project Management']
  },
  {
    org: 'GrowthOps',
    art: 'role-marketing',
    logo: '/logos/growthops.png',
    period: 'Sep 2021 — May 2022',
    title: 'Frontend Web Developer · Brand & Marketing',
    body:
      'Built AEM-based campaign pages and Vue components for **U-Mobile, Amway, AIA Singapore**. Implemented Adobe Analytics tracking, hardened frontend security, and improved page performance across three major brand clients.',
    stack: ['Vue.js', 'AEM', 'Adobe Analytics']
  },
  {
    org: 'Space X Tech',
    art: 'role-web',
    period: 'Jan 2020 — Aug 2021',
    title: 'Frontend Web Developer · Web & CMS',
    body:
      'Delivered 10+ corporate and client websites using WordPress, Vue, and Laravel. Built an internal digital asset management system from scratch. Owned site architecture, navigation, and performance.',
    stack: ['Vue.js', 'WordPress', 'Laravel', 'CMS']
  },
  {
    org: 'Prestige Atlantic Asia',
    art: 'role-erp',
    logo: '/logos/prestige.png',
    logoKeepColor: true,
    period: 'Jul 2018 — Sep 2018',
    title: 'R&D Intern',
    body:
      'Debugged production COBOL-based ERP for paper & packaging manufacturing. Prototyped an Android barcode-scanning app to automate invoice processing.',
    stack: ['COBOL', 'Android', 'ERP'],
    link: { label: 'Blog: From COBOL intern to full-stack', href: '/blog/from-cobol-to-fullstack/' }
  }
]

/** Client / product names highlighted with **…** in a role body */
export function clientsIn(text: string): string[] {
  return [...text.matchAll(/\*\*(.+?)\*\*/g)].flatMap((m) => m[1]!.split(/,\s*/))
}

/** Every client across all roles, in order — for the hero marquee */
export const clients = roles.flatMap((r) => clientsIn(r.body))
