import {defineField, defineType} from 'sanity'
import {iconOptions} from './iconOptions'

export const aboutType = defineType({
  name: 'about',
  title: 'About',
  type: 'document',
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      description: 'Main heading at the top of the About page.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      description: 'Introduction under the About page heading.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      description: 'Background image behind the About page heading. Leave blank to show the heading without a photo.',
    }),
    defineField({
      name: 'founder',
      title: 'Founder',
      type: 'object',
      description: 'Founder section on the About page. Leave the whole section empty to hide it.',
      fields: [
        defineField({
          name: 'name',
          title: 'Name',
          type: 'string',
          description: 'Founder name shown in the founder section. Leave blank to hide the name.',
        }),
        defineField({
          name: 'roles',
          title: 'Roles',
          type: 'array',
          of: [{type: 'string'}],
          description: 'Roles listed under the founder name. Leave empty to hide the list.',
        }),
        defineField({
          name: 'biography',
          title: 'Biography',
          type: 'text',
          rows: 10,
          description: 'Founder biography. Separate paragraphs with a blank line. Leave blank to hide the biography.',
        }),
        defineField({
          name: 'portrait',
          title: 'Portrait',
          type: 'image',
          options: {hotspot: true},
          description: 'Founder portrait. Leave blank to show a placeholder.',
        }),
        defineField({
          name: 'signature',
          title: 'Signature',
          type: 'image',
          options: {hotspot: true},
          description: 'Founder signature image. Leave blank to show the founder name in its place.',
        }),
      ],
    }),
    defineField({
      name: 'storyTitle',
      title: 'Story Title',
      type: 'string',
      description: 'Heading for the story section. Leave blank to hide the story heading.',
    }),
    defineField({
      name: 'story',
      title: 'Story',
      type: 'text',
      rows: 12,
      description: 'Story text. Separate paragraphs with a blank line. Leave blank, with no story title or image, to hide the story section.',
    }),
    defineField({
      name: 'storyImage',
      title: 'Story Image',
      type: 'image',
      options: {hotspot: true},
      description: 'Image in the story section. Leave blank to show a placeholder when the story section is visible.',
    }),
    defineField({
      name: 'values',
      title: 'Core Values',
      type: 'array',
      description: 'Core value cards on the About page. Leave empty to hide the section.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'iconName',
              title: 'Built-in Icon',
              type: 'string',
              options: {list: iconOptions},
              description: 'Icon shown on the value card when no custom image is set.',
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
              description: 'Name of the core value.',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 4,
              description: 'Short explanation of the core value. Leave blank to show only the title.',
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
