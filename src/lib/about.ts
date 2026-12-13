import type { IconName } from '../components/Icon/Icon'

export type About = {
  headline: string
  description: string
  heroImageUrl?: string | null
  founder?: {
    name?: string | null
    roles?: string[] | null
    biography?: string | null
    portraitUrl?: string | null
    signatureUrl?: string | null
  } | null
  storyTitle?: string | null
  story?: string | null
  storyImageUrl?: string | null
  values?: {
    _key: string
    title: string
    description?: string | null
    iconName?: IconName | null
    imageUrl?: string | null
  }[] | null
}
