import type { Block, CollectionConfig } from 'payload'

import { topics } from '@/content/insights'
import { imageField, linesField, slugField } from '@/fields/image'
import { ARTICLES_TAG, revalidateCollection } from '@/lib/revalidate'

import { editorOnly, publishedOrEditor } from './access'

/** Body blocks — one per element the article template can show (components/article/ArticleBody). */
const bodyBlocks: Block[] = [
  {
    slug: 'heading',
    labels: { singular: 'Heading', plural: 'Headings' },
    fields: [
      { name: 'text', type: 'text', required: true },
      {
        name: 'anchor',
        type: 'text',
        required: true,
        admin: { description: 'Link target for the table of contents, e.g. the-maths' },
      },
    ],
  },
  {
    slug: 'paragraph',
    labels: { singular: 'Paragraph', plural: 'Paragraphs' },
    fields: [{ name: 'text', type: 'textarea', required: true }],
  },
  {
    slug: 'table',
    labels: { singular: 'Table', plural: 'Tables' },
    fields: [
      linesField('head', 'Column headings', true),
      {
        name: 'rows',
        type: 'array',
        required: true,
        fields: [linesField('cells', 'Cells (same order as the headings)', true)],
      },
      { name: 'note', type: 'textarea' },
    ],
  },
  {
    slug: 'quote',
    labels: { singular: 'Quote', plural: 'Quotes' },
    fields: [
      { name: 'text', type: 'textarea', required: true },
      { name: 'source', type: 'text', required: true },
    ],
  },
  {
    slug: 'figure',
    labels: { singular: 'Photo', plural: 'Photos' },
    fields: [imageField('image', 'Photo'), { name: 'caption', type: 'text', required: true }],
  },
  {
    slug: 'note',
    labels: { singular: 'Note box', plural: 'Note boxes' },
    fields: [{ name: 'label', type: 'text', required: true }, linesField('items', 'Points', true)],
  },
  {
    slug: 'steps',
    labels: { singular: 'Numbered steps', plural: 'Numbered steps' },
    fields: [linesField('items', 'Steps', true)],
  },
]

const dayOnly = { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' } as const

/**
 * INSIGHTS ARTICLES — /insights and /insights/[slug]. Pages fall back to src/content/insights.ts while this
 * collection is empty. Drafts stay private until published. DUMMY articles are flagged (docs/08 rule).
 */
export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: { singular: 'Article', plural: 'Articles' },
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'topic', 'publishedAt', '_status', 'isDummy'],
    description:
      'Insights articles. Every number needs a source; every article is reviewed by an engineer who built the thing.',
    preview: (doc) => (doc?.slug ? `/insights/${doc.slug}` : null),
  },
  access: { read: publishedOrEditor, create: editorOnly, update: editorOnly, delete: editorOnly },
  versions: { drafts: true, maxPerDoc: 20 },
  defaultSort: '-publishedAt',
  hooks: revalidateCollection(ARTICLES_TAG),
  fields: [
    slugField,
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Shown large at the top of /insights. Tick one article only.',
      },
    },
    {
      name: 'isDummy',
      type: 'checkbox',
      label: 'Contains dummy data',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description: 'Untick only when every number, name and source is real.',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Article',
          fields: [
            { name: 'title', type: 'text', required: true },
            {
              name: 'shortTitle',
              type: 'text',
              admin: { description: 'Shorter title for "Most read". Optional.' },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'topic',
                  type: 'select',
                  required: true,
                  options: topics.map((t) => ({ value: t.key, label: t.label })),
                  admin: { width: '50%' },
                },
                {
                  name: 'kind',
                  type: 'text',
                  required: true,
                  admin: { width: '50%', description: 'Label after the topic, e.g. Cost teardown' },
                },
              ],
            },
            {
              name: 'excerpt',
              type: 'textarea',
              required: true,
              admin: { description: 'Card text and meta description. 1–2 sentences.' },
            },
            {
              name: 'shortAnswer',
              type: 'textarea',
              required: true,
              admin: {
                description: 'The answer in 2–3 sentences, shown first (AI answers quote this).',
              },
            },
            imageField('image', 'Cover photo'),
            {
              name: 'caption',
              type: 'text',
              required: true,
              admin: { description: 'Line under the cover photo.' },
            },
            { name: 'body', type: 'blocks', required: true, blocks: bodyBlocks },
          ],
        },
        {
          label: 'Author and dates',
          fields: [
            {
              name: 'author',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', type: 'text', required: true, admin: { width: '40%' } },
                    { name: 'role', type: 'text', required: true, admin: { width: '40%' } },
                    { name: 'initials', type: 'text', required: true, admin: { width: '20%' } },
                  ],
                },
                { name: 'bio', type: 'textarea', required: true },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'publishedAt',
                  type: 'date',
                  required: true,
                  admin: { width: '33%', date: dayOnly },
                },
                {
                  name: 'updatedOn',
                  label: 'Updated',
                  type: 'date',
                  admin: {
                    width: '33%',
                    date: dayOnly,
                    description: 'Only after a real content change.',
                  },
                },
                {
                  name: 'readMinutes',
                  type: 'number',
                  required: true,
                  min: 1,
                  admin: { width: '33%' },
                },
              ],
            },
          ],
        },
        {
          label: 'FAQ and sources',
          fields: [
            {
              name: 'faq',
              label: 'FAQ',
              type: 'array',
              fields: [
                { name: 'q', label: 'Question', type: 'text', required: true },
                { name: 'a', label: 'Answer', type: 'textarea', required: true },
              ],
            },
            linesField('sources', 'Sources'),
            linesField('tags', 'Tags (used by search)'),
            {
              name: 'solution',
              type: 'text',
              required: true,
              admin: {
                description:
                  'Slug of the related solution in the right rail, e.g. clinic-booking-assistant',
              },
            },
          ],
        },
        {
          label: 'SEO',
          fields: [
            {
              name: 'seoTitle',
              type: 'text',
              maxLength: 43,
              admin: {
                description:
                  'Search-result title when the headline is too long (max 43 characters; " | growthpilot.ai" is added).',
              },
            },
          ],
        },
      ],
    },
  ],
}
