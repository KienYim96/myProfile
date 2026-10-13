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
  items: Skill[]
}

export interface Role {
  org: string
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
