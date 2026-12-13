import {defineField, defineType} from 'sanity'

export const testimonials = defineType({
  name: 'testimonials',
  title: 'Testimonials',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Testimonial Name',
      type: 'string',
      description: 'Title shown on the testimonial card.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Testimonial Description',
      type: 'text',
      rows: 6,
      description: 'Quote shown on the testimonial card.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'serviceType',
      title: 'Service Type',
      type: 'string',
      description:
        'Filter category for this testimonial. AI Roadmap, AI Training, and AI Project Management appear under Other.',
      options: {
        list: [
          {title: 'Responsible AI Adoption', value: 'Responsible AI Adoption'},
          {title: 'AI Consulting', value: 'AI Consulting'},
          {title: 'Grant Writing', value: 'Grant Writing'},
          {title: 'AI Roadmap', value: 'AI Roadmap'},
          {title: 'AI Training', value: 'AI Training'},
          {title: 'AI Project Management', value: 'AI Project Management'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'service',
      title: 'Related Service',
      type: 'reference',
      to: [{type: 'service'}],
      description: 'Links this testimonial to a detail page even if the service is renamed.',
    }),
    defineField({
      name: 'serviceCategory',
      title: 'Service Category',
      type: 'string',
      description: 'Whether the related service is major or minor. Stored for editors. The website does not display this field.',
      options: {
        list: [
          {title: 'Major Service', value: 'major'},
          {title: 'Minor Service', value: 'minor'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'clientName',
      title: 'Client Name',
      type: 'string',
      description: 'Client name shown under the quote.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'clientTitle',
      title: 'Client Title',
      type: 'string',
      description: 'Client role shown beside the client name.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'companyName',
      title: 'Company Name',
      type: 'string',
      description: 'Company name shown under the client.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'companyLocation',
      title: 'Company Location',
      type: 'string',
      description: 'Company location shown under the company name.',
      validation: (Rule) => Rule.required(),
    }),
  ],
})
