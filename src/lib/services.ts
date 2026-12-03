export type Service = {
  _id: string
  name: string
  slug: string
  description: string
  category: 'major' | 'minor'
  imageUrl?: string | undefined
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
    iconUrl?: string | undefined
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
