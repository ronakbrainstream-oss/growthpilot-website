import type { GlobalConfig } from 'payload'

import { revalidateSite } from '@/lib/revalidate'

/**
 * FACT SHEET — single source of truth for company facts.
 * Used by Header/Footer now; later by Organization JSON-LD, About, AEO answer blocks and sales pages.
 * Rule (GEO): change a fact here once — never type it on a page.
 */
export const FactSheet: GlobalConfig = {
  slug: 'fact-sheet',
  label: 'Fact sheet',
  admin: {
    group: 'Settings',
    description:
      'Single source of truth for company facts. Every page, the footer and structured data read from here. Values marked DUMMY must be replaced before launch.',
  },
  access: { read: () => true },
  hooks: { afterChange: [revalidateSite] },
  fields: [
    {
      name: 'isDummy',
      type: 'checkbox',
      label: 'Contains dummy data',
      defaultValue: true,
      admin: { description: 'Untick only when every value below is real and approved.' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Company',
          fields: [
            { name: 'name', type: 'text', required: true, defaultValue: 'growthpilot.ai' },
            {
              name: 'description',
              type: 'textarea',
              required: true,
              admin: { description: 'Entity description used everywhere (Organization schema, About, AI answers). 1–2 sentences.' },
            },
            { name: 'tagline', type: 'textarea', admin: { description: 'Short line under the logo in the footer.' } },
            {
              type: 'row',
              fields: [
                { name: 'founded', type: 'number', admin: { width: '33%' } },
                { name: 'teamSize', type: 'text', admin: { width: '33%', description: 'e.g. 60+ people' } },
                { name: 'projects', type: 'text', admin: { width: '33%', description: 'e.g. 120+ projects' } },
              ],
            },
            {
              name: 'markets',
              type: 'array',
              admin: { description: 'Countries only — no city names in global copy.' },
              fields: [{ name: 'market', type: 'text', required: true }],
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'email', type: 'email', required: true, admin: { width: '50%' } },
                { name: 'phone', type: 'text', admin: { width: '50%' } },
              ],
            },
            { name: 'replyTime', type: 'text', defaultValue: 'Within one business day', admin: { description: 'Promise shown on forms. Keep one value site-wide.' } },
            {
              name: 'socials',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'platform',
                      type: 'select',
                      required: true,
                      options: ['LinkedIn', 'Instagram', 'X', 'YouTube', 'Facebook'],
                      admin: { width: '35%' },
                    },
                    { name: 'url', type: 'text', required: true, admin: { width: '65%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Proof',
          fields: [
            {
              name: 'ratings',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'source', type: 'text', required: true, admin: { width: '35%' } },
                    { name: 'score', type: 'text', required: true, admin: { width: '20%' } },
                    { name: 'url', type: 'text', admin: { width: '45%', description: 'Profile link (proof)' } },
                  ],
                },
              ],
            },
            {
              name: 'trustPoints',
              type: 'array',
              labels: { singular: 'Trust point', plural: 'Trust points' },
              fields: [{ name: 'text', type: 'text', required: true }],
            },
            {
              type: 'row',
              fields: [
                { name: 'systemsLive', type: 'text', admin: { width: '33%', description: 'e.g. 40+' } },
                { name: 'retention', type: 'text', admin: { width: '33%', description: 'e.g. 92%' } },
                { name: 'medianGoLive', type: 'text', admin: { width: '33%', description: 'e.g. 6 weeks' } },
              ],
            },
          ],
        },
        {
          label: 'Offers',
          fields: [
            { name: 'freeAiPlan', type: 'text', defaultValue: 'One page, with a price, within 48 hours' },
            { name: 'scopeAfterCall', type: 'text', defaultValue: 'Written scope + price within 5 business days' },
          ],
        },
      ],
    },
  ],
}
