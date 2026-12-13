export type Booking = {
  steps?: {
    _key: string
    title: string
    description?: string | null
    imageUrl?: string | null
  }[] | null
  closingTitle?: string | null
  closingDescription?: string | null
  schedulingUrl?: string | null
  closingNote?: string | null
}
