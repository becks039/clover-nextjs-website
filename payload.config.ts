import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Products } from './collections/Products'
import { Apps } from './collections/Apps'
import { SiteSettings } from './collections/SiteSettings'

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',

  admin: {
    user: Users.slug,
  },

  editor: lexicalEditor(),

  collections: [Users,Apps,Products,SiteSettings],

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),

  sharp,
})