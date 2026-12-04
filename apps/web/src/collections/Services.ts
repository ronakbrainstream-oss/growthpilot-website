import type { CollectionConfig, Field } from 'payload'

import { engines } from '@/content/service-catalogue'
import { imageField, linesField, slugField } from '@/fields/image'
import { revalidateCollection, SERVICES_TAG } from '@/lib/revalidate'

import { editorOnly, publishedOrEditor } from './access'

const half = { width: '50%' }
const third = { width: '33%' }

const options = (values: readonly string[]) => values.map((value) => ({ value, label: value }))

const text = (name: string, extra: Partial<Field> = {}): Field =>
  ({ name, type: 'text', required: true, ...extra }) as Field
const area = (name: string, extra: Partial<Field> = {}): Field =>
  ({ name, type: 'textarea', required: true, ...extra }) as Field

/** Title + intro pair used at the top of most sections. */
const heading = (): Field[] => [text('title'), area('intro')]

/**
 * SERVICES — the 36 pages at /services/{engine}/{slug}, the Services mega menu, the Services hub and the industry
 * pages. Fields mirror the service template (Figma 26:4053). Sections that are the same on every service (industry
 * photos, case results, comparison table, reviews, engagement models) are still in src/content/service-details.ts.
 * While this collection is empty the site uses src/content/service-details.ts.
 */
export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Service', plural: 'Services' },
  admin: {
    group: 'Content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'engine', 'sortOrder', 'trending', '_status', 'isDummy'],
    listSearchableFields: ['name', 'slug', 'title'],
    description: 'One page per service. Name and order also drive the Services menu and hub.',
    preview: (doc) => (doc?.slug && doc?.engine ? `/services/${doc.engine}/${doc.slug}` : null),
  },
  access: { read: publishedOrEditor, create: editorOnly, update: editorOnly, delete: editorOnly },
  versions: { drafts: true, maxPerDoc: 20 },
  defaultSort: 'sortOrder',
  hooks: revalidateCollection(SERVICES_TAG),
  fields: [
    slugField,
    {
      name: 'engine',
      label: 'Service area',
      type: 'select',
      required: true,
      index: true,
      options: engines.map((e) => ({ value: e.key, label: e.name })),
      admin: {
        position: 'sidebar',
        description: 'Part of the page address: /services/{area}/{slug}.',
      },
    },
    {
      name: 'sortOrder',
      label: 'Order in the menu',
      type: 'number',
      defaultValue: 100,
      admin: {
        position: 'sidebar',
        description: 'Lower numbers come first within the service area.',
      },
    },
    {
      name: 'trending',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Shows a "Trending" tag in the menu and on the page.',
      },
    },
    {
      name: 'isDummy',
      type: 'checkbox',
      label: 'Contains dummy data',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description: 'Untick only when every claim and number is approved.',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          fields: [
            text('name', {
              admin: {
                description:
                  'Short name used in menus, breadcrumbs and cards, e.g. "Voice AI agents".',
              },
            }),
            text('category', {
              admin: { description: 'Label above the headline, e.g. AI solutions' },
            }),
            text('title', { label: 'Headline (H1)' }),
            area('intro'),
            imageField('heroImage', 'Hero photo'),
            {
              name: 'secondaryCta',
              label: 'Second button',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [text('label', { admin: half }), text('href', { admin: half })],
                },
              ],
            },
            {
              name: 'stats',
              type: 'array',
              maxRows: 4,
              fields: [
                {
                  type: 'row',
                  fields: [
                    text('value', { admin: third }),
                    text('label', { admin: { width: '67%' } }),
                  ],
                },
              ],
            },
            {
              name: 'quickAnswer',
              type: 'group',
              admin: { description: 'The short answer AI assistants quote. 2–3 sentences.' },
              fields: [
                text('question'),
                area('answer'),
                {
                  name: 'facts',
                  type: 'array',
                  maxRows: 3,
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'icon',
                          type: 'select',
                          required: true,
                          options: options(['clock', 'blocks', 'shield']),
                          admin: { width: '20%' },
                        },
                        text('label', { admin: { width: '30%' } }),
                        text('value', { admin: half }),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'What you get',
          fields: [
            {
              name: 'deliverables',
              type: 'group',
              fields: [
                ...heading(),
                {
                  name: 'items',
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'icon',
                          type: 'select',
                          required: true,
                          options: options([
                            'target',
                            'support',
                            'phone',
                            'clipboard',
                            'blocks',
                            'shield',
                            'code',
                            'chart',
                            'rocket',
                            'search',
                          ]),
                          admin: { width: '20%' },
                        },
                        text('title', { admin: { width: '80%' } }),
                      ],
                    },
                    area('text'),
                  ],
                },
              ],
            },
            {
              name: 'useCases',
              label: 'Use cases by industry',
              type: 'group',
              fields: [
                ...heading(),
                text('linkNoun', {
                  admin: {
                    description: 'Word in the card link, e.g. "agents" → "See real estate agents"',
                  },
                }),
                {
                  name: 'items',
                  type: 'group',
                  fields: [
                    linesField('realEstate', 'Real estate', true),
                    linesField('healthcare', 'Healthcare & clinics', true),
                    linesField('ecommerce', 'E-commerce & D2C', true),
                    linesField('education', 'Education & coaching', true),
                    linesField('manufacturing', 'Manufacturing & export', true),
                    linesField('professional', 'Professional services', true),
                  ],
                },
              ],
            },
            {
              name: 'stack',
              label: 'Tools',
              type: 'group',
              fields: [...heading(), linesField('items', 'Tools', true)],
            },
          ],
        },
        {
          label: 'How we deliver',
          fields: [
            {
              name: 'process',
              type: 'group',
              fields: [
                ...heading(),
                {
                  name: 'steps',
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        text('when', { admin: { width: '20%' } }),
                        text('title', { admin: { width: '30%' } }),
                        {
                          name: 'icon',
                          type: 'select',
                          required: true,
                          options: options(['search', 'settings', 'rocket', 'trending']),
                          admin: { width: '20%' },
                        },
                        text('signOff', { label: 'You sign off', admin: { width: '30%' } }),
                      ],
                    },
                    text('text'),
                  ],
                },
                {
                  name: 'proof',
                  label: 'Example conversation (optional)',
                  type: 'group',
                  admin: { description: 'Shown only when the title is filled in.' },
                  fields: [
                    { name: 'eyebrow', type: 'text' },
                    { name: 'title', type: 'text' },
                    {
                      name: 'callouts',
                      type: 'array',
                      fields: [
                        {
                          type: 'row',
                          fields: [
                            text('title', { admin: third }),
                            text('text', { admin: { width: '67%' } }),
                          ],
                        },
                      ],
                    },
                    {
                      name: 'header',
                      label: 'Chat header',
                      type: 'group',
                      fields: [
                        {
                          type: 'row',
                          fields: [
                            { name: 'name', type: 'text', admin: half },
                            { name: 'status', type: 'text', admin: half },
                          ],
                        },
                      ],
                    },
                    {
                      name: 'messages',
                      type: 'array',
                      fields: [
                        {
                          type: 'row',
                          fields: [
                            {
                              name: 'from',
                              type: 'select',
                              required: true,
                              options: options(['customer', 'agent']),
                              admin: { width: '20%' },
                            },
                            text('text', { admin: { width: '55%' } }),
                            text('meta', { admin: { width: '25%' } }),
                          ],
                        },
                      ],
                    },
                    linesField('events', 'Events under the chat'),
                  ],
                },
              ],
            },
            {
              name: 'results',
              type: 'group',
              fields: [
                ...heading(),
                {
                  name: 'cta',
                  label: 'Offer box',
                  type: 'group',
                  fields: [
                    text('title'),
                    area('text'),
                    {
                      type: 'row',
                      fields: [text('label', { admin: half }), text('href', { admin: half })],
                    },
                  ],
                },
              ],
            },
            text('reviewsTitle', { label: 'Reviews heading' }),
          ],
        },
        {
          label: 'Cost and fit',
          fields: [
            {
              name: 'cost',
              type: 'group',
              fields: [
                {
                  name: 'drivers',
                  label: 'What decides the cost',
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        text('title', { admin: third }),
                        text('text', { admin: { width: '67%' } }),
                      ],
                    },
                  ],
                },
                area('note'),
              ],
            },
            {
              name: 'fit',
              type: 'group',
              fields: [
                linesField('good', 'Good fit when…', true),
                linesField('notFit', 'Not a fit when… (→ alternative)', true),
              ],
            },
          ],
        },
        {
          label: 'FAQ',
          fields: [
            {
              name: 'faq',
              type: 'group',
              fields: [
                text('title'),
                {
                  name: 'items',
                  type: 'array',
                  fields: [text('q', { label: 'Question' }), area('a', { label: 'Answer' })],
                },
              ],
            },
          ],
        },
        {
          label: 'Related',
          fields: [
            {
              name: 'related',
              type: 'group',
              fields: [
                ...heading(),
                {
                  name: 'combo',
                  type: 'group',
                  fields: [
                    text('title'),
                    text('text'),
                    {
                      name: 'pills',
                      type: 'array',
                      fields: [
                        {
                          type: 'row',
                          fields: [
                            {
                              name: 'icon',
                              type: 'select',
                              required: true,
                              options: options([
                                'bot',
                                'message',
                                'blocks',
                                'phone',
                                'megaphone',
                                'code',
                                'chart',
                              ]),
                              admin: half,
                            },
                            text('label', { admin: half }),
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  name: 'services',
                  label: 'Related services',
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'service',
                          type: 'relationship',
                          relationTo: 'services',
                          required: true,
                          admin: third,
                        },
                        text('text', { admin: { width: '67%' } }),
                      ],
                    },
                  ],
                },
                {
                  name: 'guides',
                  label: 'Guides',
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        {
                          name: 'minutes',
                          type: 'number',
                          required: true,
                          admin: { width: '15%' },
                        },
                        text('title', { admin: { width: '50%' } }),
                        text('href', { admin: { width: '35%' } }),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'seoTitle',
              type: 'text',
              maxLength: 60,
              admin: {
                description:
                  'Search-result title (" | growthpilot.ai" is added). Empty = "Name | Area".',
              },
            },
            {
              name: 'metaDescription',
              type: 'textarea',
              maxLength: 160,
              admin: { description: 'Search-result description. Empty = the quick answer.' },
            },
          ],
        },
      ],
    },
  ],
}
