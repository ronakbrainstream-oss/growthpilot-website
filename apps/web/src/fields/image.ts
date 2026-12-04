import type { Field } from 'payload'

/**
 * A photo for a page. Upload one to Media to replace the stock photo; until then the path below (a file in
 * /public/images) is used. Width and height keep the layout from jumping while the photo loads.
 */
export const imageField = (name: string, label: string): Field => ({
  name,
  label,
  type: 'group',
  fields: [
    {
      name: 'upload',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional. When set, this photo replaces the path below.' },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'src',
          label: 'Path',
          type: 'text',
          required: true,
          admin: { width: '50%', description: 'e.g. /images/insights/cover.jpg' },
        },
        {
          name: 'width',
          type: 'number',
          required: true,
          defaultValue: 1800,
          admin: { width: '25%' },
        },
        {
          name: 'height',
          type: 'number',
          required: true,
          defaultValue: 1200,
          admin: { width: '25%' },
        },
      ],
    },
    {
      name: 'alt',
      label: 'Alt text',
      type: 'text',
      required: true,
      admin: { description: 'Describe what the photo shows.' },
    },
  ],
})

/** A list of short lines, edited one per row. */
export const linesField = (name: string, label?: string, required = false): Field => ({
  name,
  label,
  type: 'text',
  hasMany: true,
  required,
})

/** URL slug shown in the sidebar: lowercase letters, numbers and hyphens. */
export const slugField: Field = {
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'Part of the page address. Lowercase, hyphens only. Changing it breaks old links.',
  },
  validate: (value: unknown) =>
    typeof value === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)
      ? true
      : 'Use lowercase letters, numbers and hyphens only.',
}
