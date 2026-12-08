import type { CollectionConfig } from 'payload'

import { notifyNewLead } from '@/hooks/notifyNewLead'
import { budgetOptions, serviceOptions, timelineOptions } from '@/lib/leads'

const toOptions = (list: readonly { value: string; label: string }[]) => list.map(({ value, label }) => ({ value, label }))

/**
 * Enquiries from the website forms. Created only by the server action (local API, server-side validation);
 * the public REST/GraphQL API cannot create, read or change them. CRM sync comes with integrations (DEV3).
 */
export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: 'Lead', plural: 'Leads' },
  admin: {
    group: 'Leads',
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'service', 'status', 'createdAt'],
    description: 'Enquiries sent from the website. Reply within one business day.',
  },
  access: {
    create: () => false,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  timestamps: true,
  hooks: { afterChange: [notifyNewLead] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'email', type: 'email', required: true, admin: { width: '50%' } },
      ],
    },
    { name: 'phone', type: 'text', admin: { description: 'Optional — asked in the enquiry popup' } },
    {
      type: 'row',
      fields: [
        { name: 'service', type: 'select', options: toOptions(serviceOptions), admin: { width: '33%' } },
        { name: 'timeline', type: 'select', options: toOptions(timelineOptions), admin: { width: '33%' } },
        { name: 'budget', type: 'select', options: toOptions(budgetOptions), admin: { width: '33%' } },
      ],
    },
    // Optional on the Contact page form ("In one line, what should we solve? (optional)").
    { name: 'message', type: 'textarea' },
    {
      type: 'row',
      fields: [
        { name: 'company', type: 'text', admin: { width: '50%' } },
        {
          name: 'nda',
          type: 'checkbox',
          label: 'Asked for a mutual NDA first',
          defaultValue: false,
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'status',
          type: 'select',
          defaultValue: 'new',
          options: [
            { value: 'new', label: 'New' },
            { value: 'contacted', label: 'Contacted' },
            { value: 'qualified', label: 'Qualified' },
            { value: 'closed', label: 'Closed' },
            { value: 'spam', label: 'Spam' },
          ],
          admin: { width: '50%' },
        },
        { name: 'sourcePage', type: 'text', admin: { width: '50%', readOnly: true, description: 'Page the form was sent from' } },
      ],
    },
  ],
}
