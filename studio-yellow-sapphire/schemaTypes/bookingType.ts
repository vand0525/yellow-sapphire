import {defineField, defineType} from 'sanity'

export const bookingType = defineType({
  name: 'booking',
  title: 'Booking',
  type: 'document',
  fields: [
    defineField({
      name: 'steps',
      title: 'Steps',
      type: 'array',
      description: 'Steps shown in the booking dialog. Leave empty to hide the steps.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              description: 'Heading for this booking step.',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 4,
              description: 'Explanation of this booking step. Leave blank to show only the title.',
            }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {hotspot: true},
              description: 'Illustration for this booking step. Leave blank to show a placeholder.',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              media: 'image',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'closingTitle',
      title: 'Closing Title',
      type: 'string',
      description: 'Heading under the booking steps. Leave blank to hide the heading.',
    }),
    defineField({
      name: 'closingDescription',
      title: 'Closing Description',
      type: 'text',
      rows: 4,
      description: 'Text under the booking closing heading. Leave blank to hide the paragraph.',
    }),
    defineField({
      name: 'schedulingUrl',
      title: 'Google Workspace Booking URL',
      type: 'url',
      description: 'Link opened by Schedule your meeting. Leave blank to disable that button.',
      validation: (Rule) => Rule.uri({scheme: ['https']}),
    }),
    defineField({
      name: 'closingNote',
      title: 'Closing Note',
      type: 'string',
      description: 'Small note under the schedule button. Leave blank to hide the note.',
    }),
  ],
  preview: {
    select: {
      title: 'closingTitle',
    },
  },
})
