import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

const singletonTypes = new Set(['home', 'about', 'booking', 'site'])

export default defineConfig({
  name: 'default',
  title: 'Yellow-Sapphire',

  projectId: 'rrm75v0r',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Home')
              .id('home')
              .child(S.document().schemaType('home').documentId('home').title('Home')),
            S.listItem()
              .title('About')
              .id('about')
              .child(S.document().schemaType('about').documentId('about').title('About')),
            S.listItem()
              .title('Booking')
              .id('booking')
              .child(S.document().schemaType('booking').documentId('booking').title('Booking')),
            S.listItem()
              .title('Site')
              .id('site')
              .child(S.document().schemaType('site').documentId('site').title('Site')),
            S.divider(),
            S.documentTypeListItem('service').title('Services'),
            S.documentTypeListItem('testimonials').title('Testimonials'),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({schemaType}) => !singletonTypes.has(schemaType)),
  },

  document: {
    actions: (previous, {schemaType}) =>
      singletonTypes.has(schemaType)
        ? previous.filter(({action}) => action !== 'delete' && action !== 'duplicate')
        : previous,
    newDocumentOptions: (previous, {creationContext}) =>
      creationContext.type === 'global'
        ? previous.filter((item) => !singletonTypes.has(item.templateId))
        : previous,
  },
})
