import type { CollectionConfig } from 'payload'

import { notifyNewApplication } from '@/hooks/notifyNewApplication'
import { locationOptions } from '@/lib/applications'

/**
 * Job applications from the /careers form. Created only by the server action (local API, server-side validation);
 * the public REST/GraphQL API cannot create, read or change them. Delete 12 months after the process ends
 * (promised on /careers and in the Privacy Policy).
 */
export const Applications: CollectionConfig = {
  slug: 'applications',
  labels: { singular: 'Application', plural: 'Applications' },
  admin: {
    group: 'Leads',
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'location', 'status', 'createdAt'],
    description: 'Job applications from /careers. Reply within 5 working days; delete 12 months after the process ends.',
  },
  access: {
    create: () => false,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  timestamps: true,
  hooks: { afterChange: [notifyNewApplication] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'email', type: 'email', required: true, admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        // Text, not a select: roles open and close in src/content/careers.ts without a database migration.
        { name: 'role', type: 'text', required: true, admin: { width: '50%', description: 'Role id from the careers page' } },
        {
          name: 'location',
          type: 'select',
          options: locationOptions.map(({ value, label }) => ({ value, label })),
          admin: { width: '50%' },
        },
      ],
    },
    { name: 'link', type: 'text', required: true, label: 'LinkedIn / portfolio link' },
    { name: 'message', type: 'textarea', required: true, label: 'What they have built' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { value: 'new', label: 'New' },
        { value: 'reviewing', label: 'Reviewing' },
        { value: 'interview', label: 'Interview' },
        { value: 'offer', label: 'Offer' },
        { value: 'hired', label: 'Hired' },
        { value: 'declined', label: 'Declined' },
        { value: 'spam', label: 'Spam' },
      ],
    },
  ],
}
