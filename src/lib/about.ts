import type { IconName } from '../components/Icon/Icon'

export type About = {
  headline: string
  description: string
  heroImageUrl?: string | null
  founder: {
    name: string
    roles: string[]
    biography: string
    portraitUrl?: string | null
    signatureUrl?: string | null
  }
  storyTitle: string
  story: string
  storyImageUrl?: string | null
  values: {
    _key: string
    title: string
    description: string
    iconName?: IconName | null
    imageUrl?: string | null
  }[]
}
