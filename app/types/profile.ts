export interface Profile {
  name: string
  role: string
  /** Hero tagline — `{years}` is replaced with derived years of experience */
  tagline: string
  availability: string
  location: string
  locations: string[]
  email: string
  github: string
  /** Leave empty to hide the LinkedIn card and links */
  linkedin: string
  stack: string[]
  /** Month the professional career started (`YYYY-MM`), used to derive years of experience */
  careerStart: string
  projectCount: number
}

export interface Stat {
  value: number
  suffix: string
  label: string
}

export interface MetaItem {
  label: string
  value: string
}

export interface Skill {
  name: string
  /** Iconify name, e.g. `simple-icons:vuedotjs` */
  icon?: string
}

export interface SkillGroup {
  label: string
  /** Spans the rest of the row and lists its items in three columns */
  wide?: boolean
  items: Skill[]
}

export interface ProjectNote {
  title: string
  body: string
}

/** Who does the work in a step; `Human` is styled quieter than the other two */
export type StepTag = 'AI' | 'Automation' | 'Human'

export interface ProjectStep extends ProjectNote {
  tags: StepTag[]
}

export interface ProjectVideo {
  /** Paths under `public/` */
  src: string
  poster: string
  /** Read out by screen readers */
  label: string
}

export interface Project {
  /** Section id, used by the nav and `#anchor` links */
  id: string
  navLabel: string
  /** Small label above the heading, e.g. `Personal project` */
  kind: string
  name: string
  /** Large section heading */
  headline: string
  period: string
  /** Paragraph text; wrap names in **double asterisks** to highlight them */
  summary: string
  link?: { label: string; href: string }
  /** Shown beside the heading, in place of the stats */
  video?: ProjectVideo
  /** Decorative picture beside the heading when there is no video, under `public/` (1400×640) */
  art?: string
  stats?: Stat[]
  /** Pipeline steps in order; the layout has room for five on one row */
  steps: ProjectStep[]
  challenges: ProjectNote[]
  stack: string[]
}

export interface Role {
  /** Shown under the stack, e.g. a blog post about the job. A path on this site */
  link?: { label: string; href: string }
  org: string
  /** Keycap picture for the industry, a file name in `public/graphics` */
  art: string
  logo?: string
  /** Logo keeps its original colours instead of being rendered white */
  logoKeepColor?: boolean
  /** Square logo — rendered at a fixed square size */
  logoSquare?: boolean
  period: string
  title: string
  /** Paragraph text; wrap client names in **double asterisks** to highlight them */
  body: string
  stack: string[]
}
