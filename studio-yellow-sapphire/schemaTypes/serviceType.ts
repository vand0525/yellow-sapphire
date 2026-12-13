import {defineField, defineType} from 'sanity'
import {iconOptions} from './iconOptions'

export const serviceType = defineType({
  name: 'service',
  title: 'Services',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Service Name',
      type: 'string',
      description: 'Service name shown on the services list and the detail page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      description: 'Leave empty for a service card without a detail page.',
    }),
    defineField({
      name: 'description',
      title: 'Service Description',
      type: 'text',
      rows: 6,
      description: 'Short description on the service card. Also used on the detail page when the hero description is blank.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Service Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'Image on the service card. Leave blank to show a placeholder.',
    }),
    defineField({
      name: 'heroImage',
      title: 'Service Hero Image',
      type: 'image',
      options: {hotspot: true},
      description: 'Background image on the service detail page. Leave blank to show the heading without a photo.',
    }),
    defineField({
      name: 'heroDescription',
      title: 'Service Hero Description',
      type: 'text',
      rows: 3,
      description: 'Short introduction for the detail page. Leave blank to use the service description.',
    }),
    defineField({
      name: 'category',
      title: 'Service Category',
      type: 'string',
      description: 'Major services appear in the main list. Minor services appear under Other Services.',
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
      name: 'whatWeDoDescription',
      title: 'What We Do - Section Description',
      type: 'text',
      rows: 3,
      description: 'Introduction under What We Do on the detail page. Leave blank to hide this paragraph.',
    }),
    defineField({
      name: 'whatWeDo',
      title: 'What We Do - Cards',
      type: 'array',
      description: 'Cards in the What We Do section. Leave empty to show only the section description, or hide the section if that is also blank.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              description: 'Heading on the What We Do card.',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 4,
              description: 'Text on the What We Do card. Leave blank to show only the title.',
            }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {hotspot: true},
              description: 'Image on the What We Do card. Leave blank to show a placeholder.',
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
      name: 'whoWeHelpDescription',
      title: 'Who We Help - Section Description',
      type: 'text',
      rows: 3,
      description: 'Introduction under Who We Help on the detail page. Leave blank to hide this paragraph.',
    }),
    defineField({
      name: 'whoWeHelp',
      title: 'Who We Help',
      type: 'array',
      description: 'Cards in the Who We Help section. Leave empty to show only the section description, or hide the section if that is also blank.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'iconName',
              title: 'Built-in Icon',
              type: 'string',
              options: {list: iconOptions},
              description: 'Icon shown on the Who We Help card.',
            }),
            defineField({
              name: 'image',
              title: 'Legacy Icon Image',
              type: 'image',
              hidden: true,
              description: 'Older icon image kept for existing services. Hidden from editors.',
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              description: 'Heading on the Who We Help card.',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 4,
              description: 'Text on the Who We Help card. Leave blank to show only the title.',
            }),
          ],
          preview: {
            select: {
              title: 'title',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'howWeWorkDescription',
      title: 'How We Work - Section Description',
      type: 'text',
      rows: 3,
      description: 'Introduction under How We Work on the detail page. Leave blank to hide this paragraph.',
    }),
    defineField({
      name: 'howWeWork',
      title: 'How We Work',
      type: 'array',
      description: 'Steps in the How We Work section. Leave empty to show only the section description, or hide the section if that is also blank.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              description: 'Heading for this process step.',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 4,
              description: 'Text for this process step. Leave blank to show only the title.',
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
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'category',
      media: 'image',
    },
  },
})
