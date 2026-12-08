export const testimonialServiceLabels = new Map([
  ['Responsible AI Adoption', 'Responsible AI'],
  ['AI Consulting', 'Consulting'],
  ['Grant Writing', 'Grant Writing'],
]);

export type Testimonial = {
  _id: string
  name: string
  slug: string
  description: string
  serviceType: string
  serviceId?: string | null
  clientName: string
  clientTitle: string
  companyName: string
  companyLocation: string
}
