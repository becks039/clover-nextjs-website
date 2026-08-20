import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',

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
      required: true,
    },

    {
      name: 'image',
      type: 'text',
      required: true,
    },

    {
      name: 'specs',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'spec',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}