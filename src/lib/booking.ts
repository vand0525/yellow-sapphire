export type Booking = {
  steps: {
    _key: string
    title: string
    description: string
    imageUrl?: string | null
  }[]
  closingTitle: string
  closingDescription: string
  schedulingUrl?: string | null
  closingNote?: string | null
}
