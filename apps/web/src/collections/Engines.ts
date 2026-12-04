import type { Block, CollectionConfig, Field } from 'payload'

import { engines } from '@/content/service-catalogue'
import { imageField, linesField } from '@/fields/image'
import { revalidateCollection, SERVICES_TAG } from '@/lib/revalidate'

import { editorOnly, publishedOrEditor } from './access'

const half = { width: '50%' }
const third = { width: '33%' }
const quarter = { width: '25%' }

const options = (values: readonly string[]) => values.map((value) => ({ value, label: value }))
const text = (name: string, extra: Partial<Field> = {}): Field =>
  ({ name, type: 'text', required: true, ...extra }) as Field
const area = (name: string, extra: Partial<Field> = {}): Field =>
  ({ name, type: 'textarea', required: true, ...extra }) as Field
const intro = (): Field[] => [text('eyebrow'), text('title'), area('intro')]
const valueLabel = (name: string): Field => ({
  name,
  type: 'group',
  fields: [
    { type: 'row', fields: [text('value', { admin: half }), text('label', { admin: half })] },
  ],
})

/** The one section only this service area has (Figma dev note 70:8650). Each area uses one of these. */
const signatureBlocks: Block[] = [
  {
    slug: 'workflow',
    labels: { singular: 'Workflow walk-through', plural: 'Workflow walk-throughs' },
    fields: [
      ...intro(),
      text('example'),
      {
        name: 'steps',
        type: 'array',
        fields: [
          {
            type: 'row',
            fields: [
              {
                name: 'actor',
                type: 'select',
                required: true,
                options: options(['Customer', 'Agent', 'Your team', 'System']),
                admin: quarter,
              },
              text('title', { admin: quarter }),
              { name: 'checkpoint', label: 'Human checkpoint', type: 'checkbox', admin: quarter },
            ],
          },
          text('text'),
        ],
      },
      valueLabel('before'),
      valueLabel('after'),
    ],
  },
  {
    slug: 'stack',
    labels: { singular: 'Tech stack', plural: 'Tech stacks' },
    fields: [
      ...intro(),
      {
        name: 'layers',
        type: 'array',
        fields: [text('name'), linesField('items', 'Tools', true), text('why')],
      },
      linesField('handover', 'What you get at handover', true),
    ],
  },
  {
    slug: 'report',
    labels: { singular: 'Sample report', plural: 'Sample reports' },
    fields: [
      ...intro(),
      text('period'),
      {
        name: 'kpis',
        label: 'KPIs',
        type: 'array',
        fields: [
          {
            type: 'row',
            fields: [
              text('label', { admin: third }),
              text('value', { admin: third }),
              text('delta', { admin: third }),
            ],
          },
        ],
      },
      {
        name: 'channels',
        type: 'array',
        fields: [
          {
            type: 'row',
            fields: [
              text('name', { admin: half }),
              { name: 'leads', type: 'number', required: true, admin: half },
            ],
          },
        ],
      },
      {
        name: 'notes',
        type: 'array',
        fields: [text('title'), area('text')],
      },
    ],
  },
  {
    slug: 'reliability',
    labels: { singular: 'Reliability and cost', plural: 'Reliability and cost' },
    fields: [
      ...intro(),
      {
        name: 'metrics',
        type: 'array',
        fields: [
          {
            type: 'row',
            fields: [
              text('value', { admin: third }),
              text('label', { admin: third }),
              text('note', { admin: third }),
            ],
          },
        ],
      },
      {
        name: 'cost',
        type: 'group',
        fields: [
          {
            type: 'row',
            fields: [
              text('before', { admin: quarter }),
              text('after', { admin: quarter }),
              text('label', { admin: half }),
            ],
          },
        ],
      },
      {
        name: 'stages',
        type: 'array',
        fields: [
          {
            type: 'row',
            fields: [
              text('title', { admin: quarter }),
              text('text', { admin: half }),
              text('rollback', { admin: quarter }),
            ],
          },
        ],
      },
    ],
  },
]

/**
 * SERVICE AREAS — the four hub pages /services/{build|grow|automate|scale} (Figma 70:8098). The four areas, their
 * numbers and names are fixed (they are the page addresses and the design); everything on the page is edited here.
 * The services listed in menus come from the Services collection. While this collection is empty the site uses
 * src/content/engine-hubs.ts.
 */
export const Engines: CollectionConfig = {
  slug: 'engines',
  labels: { singular: 'Service area', plural: 'Service areas' },
  admin: {
    group: 'Content',
    useAsTitle: 'label',
    defaultColumns: ['label', 'key', '_status', 'isDummy'],
    description: 'The four service-area pages: Build, Grow, Automate, Scale.',
    preview: (doc) => (doc?.key ? `/services/${doc.key}` : null),
  },
  access: { read: publishedOrEditor, create: editorOnly, update: editorOnly, delete: editorOnly },
  versions: { drafts: true, maxPerDoc: 20 },
  defaultSort: 'key',
  hooks: revalidateCollection(SERVICES_TAG),
  fields: [
    {
      name: 'key',
      label: 'Service area',
      type: 'select',
      required: true,
      unique: true,
      index: true,
      options: engines.map((e) => ({ value: e.key, label: e.name })),
      admin: { position: 'sidebar', description: 'Fixed: the page address /services/{area}.' },
    },
    {
      name: 'isDummy',
      type: 'checkbox',
      label: 'Contains dummy data',
      defaultValue: true,
      admin: { position: 'sidebar', description: 'Untick only when every number is approved.' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          fields: [
            text('summary', {
              admin: {
                description:
                  'One line on menus and cards, e.g. "AI agents and workflows that do the repetitive work".',
              },
            }),
            text('label', {
              label: 'Eyebrow',
              admin: { description: 'e.g. Engine 03 — Automate · AI' },
            }),
            text('title', { label: 'Headline (H1)' }),
            area('intro'),
            imageField('heroImage', 'Hero photo'),
            {
              name: 'heroLayout',
              type: 'select',
              required: true,
              options: options(['split', 'band', 'portrait', 'fullBleed']),
              admin: { description: 'How the hero frames the photo.' },
            },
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
              name: 'shortAnswer',
              type: 'group',
              fields: [
                text('question'),
                area('answer'),
                {
                  name: 'facts',
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        text('label', { admin: third }),
                        text('value', { admin: { width: '67%' } }),
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Compare and services',
          fields: [
            {
              name: 'compare',
              type: 'group',
              fields: [
                text('title'),
                area('intro'),
                {
                  name: 'options',
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [text('name', { admin: half }), text('title', { admin: half })],
                    },
                    text('text'),
                    text('example'),
                    {
                      type: 'row',
                      fields: [
                        text('chooseWhen', { admin: half }),
                        text('typicalBuild', { admin: quarter }),
                        { name: 'mostAsked', type: 'checkbox', admin: quarter },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              name: 'services',
              label: 'Service table',
              type: 'group',
              fields: [
                text('eyebrow'),
                text('title'),
                {
                  name: 'groups',
                  type: 'array',
                  fields: [
                    text('name'),
                    {
                      name: 'items',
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
                            text('firstVersion', { admin: quarter }),
                            { name: 'mostAsked', type: 'checkbox', admin: quarter },
                          ],
                        },
                        {
                          type: 'row',
                          fields: [text('does', { admin: half }), text('youGet', { admin: half })],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Signature section',
          fields: [
            {
              name: 'signature',
              type: 'blocks',
              required: true,
              minRows: 1,
              maxRows: 1,
              blocks: signatureBlocks,
            },
          ],
        },
        {
          label: 'Results and standards',
          fields: [
            {
              name: 'results',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    text('metric', { admin: quarter }),
                    text('label', { admin: { width: '75%' } }),
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    text('client', { admin: third }),
                    text('service', { admin: third }),
                    text('href', { admin: third }),
                  ],
                },
              ],
            },
            {
              name: 'standards',
              type: 'group',
              fields: [
                ...intro(),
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
                            'users',
                            'check',
                            'shield',
                            'chart',
                            'code',
                            'handover',
                            'target',
                            'gauge',
                          ]),
                          admin: quarter,
                        },
                        text('title', { admin: { width: '75%' } }),
                      ],
                    },
                    area('text'),
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'First 90 days, FAQ, CTA',
          fields: [
            {
              name: 'ninetyDays',
              label: 'First 90 days',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    text('when', { admin: quarter }),
                    text('title', { admin: quarter }),
                    text('model', { admin: half }),
                  ],
                },
                text('text'),
                text('signOff', { label: 'You sign off' }),
              ],
            },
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
            {
              name: 'cta',
              label: 'Call to action',
              type: 'group',
              fields: [text('title'), area('intro')],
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
              admin: { description: 'Search-result title (" | growthpilot.ai" is added).' },
            },
            {
              name: 'metaDescription',
              type: 'textarea',
              maxLength: 160,
              admin: { description: 'Search-result description. Empty = the short answer.' },
            },
          ],
        },
      ],
    },
  ],
}
