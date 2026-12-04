import type { CollectionConfig, Field } from 'payload'

import { engines } from '@/content/service-catalogue'
import { caseIndustries } from '@/content/work'
import { imageField, linesField, slugField } from '@/fields/image'
import { CASES_TAG, revalidateCollection } from '@/lib/revalidate'

import { editorOnly, publishedOrEditor } from './access'

const half = { width: '50%' }
const third = { width: '33%' }

const labelValue = (name: string, label: string): Field => ({
  name,
  label,
  type: 'array',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', required: true, admin: half },
        { name: 'value', type: 'text', required: true, admin: half },
      ],
    },
  ],
})

/**
 * CASE STUDIES — the /work cards and the /work/[slug] pages. Pages fall back to src/content/work.ts and
 * case-studies.ts while this collection is empty. LAUNCH RULE: numbers are DUMMY until the client approves them.
 */
export const Cases: CollectionConfig = {
  slug: 'cases',
  labels: { singular: 'Case study', plural: 'Case studies' },
  admin: {
    group: 'Content',
    useAsTitle: 'headline',
    defaultColumns: ['headline', 'client', 'industry', 'sortOrder', '_status', 'isDummy'],
    description:
      'Client results. Every number shows where the client started, the time window and its source — and is approved by the client.',
    preview: (doc) => (doc?.slug ? `/work/${doc.slug}` : null),
  },
  access: { read: publishedOrEditor, create: editorOnly, update: editorOnly, delete: editorOnly },
  versions: { drafts: true, maxPerDoc: 20 },
  defaultSort: 'sortOrder',
  hooks: revalidateCollection(CASES_TAG),
  fields: [
    slugField,
    {
      name: 'sortOrder',
      label: 'Order on /work',
      type: 'number',
      defaultValue: 100,
      admin: { position: 'sidebar', description: 'Lower numbers come first.' },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Marks the featured case.' },
    },
    {
      name: 'isDummy',
      type: 'checkbox',
      label: 'Contains dummy data',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description: 'Untick only when the client has approved every number and the quote.',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Card',
          description: 'The card on /work and in "Related cases".',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'client',
                  type: 'text',
                  admin: { width: '50%', description: 'Leave empty when the case is under NDA.' },
                },
                { name: 'country', type: 'text', required: true, admin: { width: '50%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'engine',
                  label: 'Service',
                  type: 'select',
                  required: true,
                  options: engines.map((e) => ({
                    value: e.key,
                    label: e.key[0].toUpperCase() + e.key.slice(1),
                  })),
                  admin: half,
                },
                {
                  name: 'industry',
                  type: 'select',
                  required: true,
                  options: caseIndustries.map((i) => ({ value: i.key, label: i.label })),
                  admin: half,
                },
              ],
            },
            { name: 'title', label: 'Card title', type: 'text', required: true },
            {
              name: 'metrics',
              label: 'Card metrics',
              type: 'array',
              minRows: 2,
              maxRows: 2,
              required: true,
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'value', type: 'text', required: true, admin: half },
                    { name: 'label', type: 'text', required: true, admin: half },
                  ],
                },
              ],
            },
            imageField('image', 'Photo'),
          ],
        },
        {
          label: 'Story',
          fields: [
            {
              name: 'headline',
              type: 'text',
              required: true,
              admin: { description: 'H1 of the case page.' },
            },
            { name: 'intro', type: 'textarea', required: true },
            {
              name: 'caption',
              type: 'text',
              required: true,
              admin: { description: 'Line under the photo.' },
            },
            {
              type: 'row',
              fields: [
                { name: 'industryLabel', type: 'text', required: true, admin: third },
                { name: 'engineTag', type: 'text', required: true, admin: third },
                { name: 'engagementTag', type: 'text', required: true, admin: third },
              ],
            },
            labelValue('facts', 'Facts (Client, Size, Engagement, Team, Live since)'),
            {
              name: 'shortAnswer',
              type: 'group',
              fields: [
                { name: 'question', type: 'text', required: true },
                { name: 'answer', type: 'textarea', required: true },
                labelValue('facts', 'Answer facts'),
              ],
            },
          ],
        },
        {
          label: 'Results',
          fields: [
            {
              name: 'results',
              type: 'group',
              fields: [
                {
                  name: 'metrics',
                  label: 'Metrics with receipts',
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'value', type: 'text', required: true, admin: third },
                        { name: 'label', type: 'text', required: true, admin: { width: '67%' } },
                      ],
                    },
                    {
                      type: 'row',
                      fields: [
                        { name: 'before', type: 'text', required: true, admin: third },
                        { name: 'window', type: 'text', required: true, admin: third },
                        { name: 'source', type: 'text', required: true, admin: third },
                      ],
                    },
                  ],
                },
                {
                  name: 'didNotMove',
                  label: 'What did not move',
                  type: 'textarea',
                  required: true,
                },
              ],
            },
            {
              name: 'problem',
              type: 'group',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'intro', type: 'textarea', required: true },
                {
                  name: 'points',
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'value', type: 'text', required: true, admin: { width: '20%' } },
                        { name: 'title', type: 'text', required: true, admin: { width: '40%' } },
                        { name: 'text', type: 'text', required: true, admin: { width: '40%' } },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'What we built',
          fields: [
            {
              name: 'built',
              type: 'group',
              fields: [
                { name: 'title', type: 'text', required: true },
                {
                  name: 'columns',
                  type: 'array',
                  fields: [
                    { name: 'label', type: 'text', required: true },
                    linesField('items', 'Items', true),
                  ],
                },
                { name: 'rule', label: 'Human handoff rule', type: 'textarea', required: true },
              ],
            },
            {
              name: 'timeline',
              type: 'group',
              fields: [
                { name: 'title', type: 'text', required: true },
                {
                  name: 'steps',
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'when', type: 'text', required: true, admin: { width: '20%' } },
                        { name: 'title', type: 'text', required: true, admin: { width: '30%' } },
                        { name: 'text', type: 'text', required: true, admin: { width: '50%' } },
                      ],
                    },
                  ],
                },
                {
                  name: 'changes',
                  label: 'Changes of mind',
                  type: 'array',
                  fields: [
                    { name: 'title', type: 'text', required: true },
                    { name: 'text', type: 'textarea', required: true },
                  ],
                },
              ],
            },
            {
              name: 'stack',
              type: 'group',
              fields: [
                {
                  name: 'groups',
                  label: 'Tools',
                  type: 'array',
                  fields: [
                    { name: 'label', type: 'text', required: true },
                    linesField('items', 'Items', true),
                  ],
                },
                {
                  name: 'team',
                  type: 'array',
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'role', type: 'text', required: true, admin: third },
                        { name: 'text', type: 'text', required: true, admin: third },
                        { name: 'time', type: 'text', required: true, admin: third },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Quote and CTA',
          fields: [
            {
              name: 'quote',
              type: 'group',
              fields: [
                { name: 'text', type: 'textarea', required: true },
                {
                  type: 'row',
                  fields: [
                    { name: 'author', type: 'text', required: true, admin: half },
                    { name: 'initials', type: 'text', required: true, admin: { width: '20%' } },
                    { name: 'note', type: 'text', required: true, admin: { width: '30%' } },
                  ],
                },
              ],
            },
            {
              name: 'cta',
              label: 'Call to action',
              type: 'group',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'intro', type: 'textarea', required: true },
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
              required: true,
              maxLength: 43,
              admin: {
                description:
                  'Search-result title (max 43 characters; " | growthpilot.ai" is added).',
              },
            },
          ],
        },
      ],
    },
  ],
}
