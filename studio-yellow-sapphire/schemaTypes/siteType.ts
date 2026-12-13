import {defineField, defineType} from 'sanity'

export const siteType = defineType({
  name: 'site',
  title: 'Site',
  type: 'document',
  fields: [
    defineField({
      name: 'servicesHeadline',
      title: 'Services Headline',
      type: 'string',
      description: 'Heading at the top of the Services page. Leave blank to hide the heading.',
    }),
    defineField({
      name: 'servicesIntroduction',
      title: 'Services Introduction',
      type: 'text',
      rows: 4,
      description: 'Introduction under the Services page heading. Leave blank to hide the paragraph.',
    }),
    defineField({
      name: 'testimonialsHeadline',
      title: 'Testimonials Headline',
      type: 'string',
      description: 'Heading at the top of the Testimonials page. Leave blank to hide the heading.',
    }),
    defineField({
      name: 'testimonialsIntroduction',
      title: 'Testimonials Introduction',
      type: 'text',
      rows: 4,
      description:
        'Introduction under the Testimonials page heading. Leave blank to hide the paragraph.',
    }),
    defineField({
      name: 'footerHeadline',
      title: 'Footer Headline',
      type: 'string',
      description: 'Heading in the booking section of the footer. Leave blank to hide the heading.',
    }),
    defineField({
      name: 'footerIntroduction',
      title: 'Footer Introduction',
      type: 'text',
      rows: 3,
      description:
        'Text under the footer booking heading. Leave blank to hide the paragraph.',
    }),
  ],
  preview: {
    select: {
      title: 'servicesHeadline',
    },
    prepare({title}) {
      return {title: title || 'Site'}
    },
  },
})
