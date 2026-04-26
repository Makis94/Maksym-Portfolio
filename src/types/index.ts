export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  gradient: string
  image?: string
}

export interface TimelineProject {
  id: string
  title: string
  description: string
  tags: string[]
  period: string
}

export interface TimelineYear {
  year: number
  projects: TimelineProject[]
}

export interface Skill {
  name: string
  category: 'frontend' | 'backend' | 'ai'
  level: number // 1–5
}

export interface NavItem {
  label: string
  href: string
}
