import type { Field, GlobalConfig } from 'payload'

import { revalidateSite } from '@/lib/revalidate'

const link = (descriptionLabel = 'Link'): Field[] => [
  {
    type: 'row',
    fields: [
      { name: 'label', type: 'text', required: true, admin: { width: '40%' } },
      {
        name: 'href',
        type: 'text',
        required: true,
        admin: { width: '60%', description: `${descriptionLabel} URL — internal paths start with / (e.g. /services)` },
      },
    ],
  },
]

/** Header + footer menus. Mega-menu contents come with the Services/Industries collections (DEV2). */
export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Navigation',
  admin: {
    group: 'Settings',
    description: 'Header menu, header button and footer links. Changes appear on every page after saving.',
  },
  access: { read: () => true },
  hooks: { afterChange: [revalidateSite] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Header',
          fields: [
            {
              name: 'primary',
              label: 'Main menu',
              type: 'array',
              maxRows: 7,
              admin: { description: 'Keep 5–6 items. "Has dropdown" shows the chevron (mega menu).' },
              fields: [...link('Menu item'), { name: 'hasMenu', label: 'Has dropdown', type: 'checkbox', defaultValue: false }],
            },
            {
              name: 'contactLink',
              type: 'group',
              label: 'Contact link (right side)',
              fields: link('Contact'),
            },
            {
              name: 'cta',
              type: 'group',
              label: 'Header button',
              fields: [
                ...link('Button'),
                { name: 'shortLabel', type: 'text', required: true, admin: { description: 'Mobile label (e.g. "Book a call")' } },
              ],
            },
          ],
        },
        {
          label: 'Footer',
          fields: [
            {
              name: 'footerColumns',
              type: 'array',
              maxRows: 5,
              fields: [
                { name: 'heading', type: 'text', required: true },
                {
                  name: 'links',
                  type: 'array',
                  fields: [
                    ...link(),
                    { name: 'tag', type: 'text', admin: { description: 'Optional lime tag, e.g. TRENDING' } },
                  ],
                },
              ],
            },
            { name: 'legalLinks', type: 'array', fields: link('Legal') },
          ],
        },
      ],
    },
  ],
}
