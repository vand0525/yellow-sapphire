import {defineField, defineType} from 'sanity'

export const aboutType = defineType({
  name: 'about',
  title: 'About',
  type: 'document',
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
    }),
    defineField({
      name: 'founder',
      title: 'Founder',
      type: 'object',
      fields: [
        defineField({
          name: 'name',
          title: 'Name',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'roles',
          title: 'Roles',
          type: 'array',
          of: [{type: 'string'}],
          validation: (Rule) => Rule.required().min(1),
        }),
        defineField({
          name: 'biography',
          title: 'Biography',
          type: 'text',
          rows: 10,
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'portrait',
          title: 'Portrait',
          type: 'image',
          options: {hotspot: true},
        }),
        defineField({
          name: 'signature',
          title: 'Signature',
          type: 'image',
          options: {hotspot: true},
        }),
      ],
    }),
    defineField({
      name: 'storyTitle',
      title: 'Story Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'story',
      title: 'Story',
      type: 'text',
      rows: 12,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'storyImage',
      title: 'Story Image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'values',
      title: 'Core Values',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'iconName',
              title: 'Built-in Icon',
              type: 'string',
              options: {
                list: [
                  {title: 'Shield with checkmark', value: 'shieldCheck'},
                  {title: 'Wrench', value: 'wrench'},
                  {title: 'Award', value: 'award'},
                  {title: 'Handshake', value: 'handshake'},
                  {title: 'Lightbulb', value: 'lightbulb'},
                  {title: 'Target', value: 'target'},
                  {title: 'Open book', value: 'bookOpen'},
                  {title: 'Team', value: 'users'},
                  {title: 'Compass', value: 'compass'},
                  {title: 'Lock', value: 'lockKeyhole'},
                  {title: 'Growth chart', value: 'chartNoAxesCombined'},
                ],
              },
            }),
            defineField({
              name: 'image',
              title: 'Custom Icon Image',
              description: 'If supplied, this image takes priority over the built-in icon.',
              type: 'image',
              options: {hotspot: true},
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 4,
              validation: (Rule) => Rule.required(),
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
      title: 'headline',
    },
  },
})
