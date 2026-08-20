import type { CollectionConfig } from 'payload'

export const Apps: CollectionConfig = {
  slug: 'apps',

  admin: {
    useAsTitle: 'name',
  },

  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },

    {
      name: 'description',
      type: 'textarea',
    },

    {
      name: 'icon',
      type: 'text',
    },
  ],
}