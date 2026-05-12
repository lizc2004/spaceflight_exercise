// Interfacce per la Spaceflight News API v4

export interface IAuthor {
  name: string
  socials: string | null
}

export interface ILaunch {
  launch_id: string
  provider: string
}

export interface IEvent {
  event_id: number
  provider: string
}

export interface IArticle {
  id: number
  title: string
  authors: IAuthor[]
  url: string
  image_url: string
  news_site: string
  summary: string
  published_at: string
  updated_at: string
  featured: boolean
  launches: ILaunch[]
  events: IEvent[]
}

export interface IArticleListResponse {
  count: number
  next: string | null
  previous: string | null
  results: IArticle[]
}
