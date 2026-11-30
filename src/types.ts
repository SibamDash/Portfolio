export type Category = 'Security' | 'Full-stack' | 'Applied AI' | 'Mobile' | 'Systems'

export type Status = 'Shipped' | 'In development'

export type Project = {
  slug: string
  title: string
  year: number
  category: Category
  tagline: string
  summary: string
  highlights: string[]
  tech: string[]
  status: Status
  repo?: string
  image?: string
}

export type Capability = {
  title: string
  body: string
  proof: string[]
  stack: string[]
}
