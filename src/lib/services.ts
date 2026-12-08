import type { IconName } from '../components/Icon/Icon'

export type Service = {
  _id: string
  name: string
  slug?: string | null
  description: string
  heroDescription?: string | null
  category: 'major' | 'minor'
  imageUrl?: string | undefined
  heroImageUrl?: string | null
  whatWeDoDescription?: string
  whatWeDo?: {
    _key: string
    title: string
    description?: string
    imageUrl?: string | undefined
  }[]
  whoWeHelpDescription?: string
  whoWeHelp?: {
    _key: string
    iconName?: IconName | null
    iconUrl?: string | null
    title: string
    description?: string
  }[]
  howWeWorkDescription?: string
  howWeWork?: {
    _key: string
    title: string
    description?: string
  }[]
}
