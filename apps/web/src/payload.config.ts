import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Leads } from './collections/Leads'
import { Applications } from './collections/Applications'
import { Articles } from './collections/Articles'
import { Cases } from './collections/Cases'
import { Engines } from './collections/Engines'
import { Services } from './collections/Services'
import { FactSheet } from './globals/FactSheet'
import { Navigation } from './globals/Navigation'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const databaseUrl = process.env.DATABASE_URL || ''
/** Staging and production run on Postgres (Neon); local development stays on the SQLite file (web.db). */
const usePostgres = /^postgres(ql)?:\/\//.test(databaseUrl)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Services, Engines, Articles, Cases, Leads, Applications, Media, Users],
  globals: [FactSheet, Navigation],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: usePostgres
    ? postgresAdapter({
        pool: { connectionString: databaseUrl },
        // Schema changes ship as migrations (src/migrations) and run when the server starts in production.
        prodMigrations: migrations,
      })
    : sqliteAdapter({
        client: {
          url: databaseUrl,
        },
      }),
  sharp,
  // Largest file the admin accepts (10 MB) — larger photos should be resized before upload.
  upload: { limits: { fileSize: 10_000_000 } },
  plugins: [
    // Vercel's file system is read-only, so uploads go to Vercel Blob when its token is set; locally they stay on disk.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
