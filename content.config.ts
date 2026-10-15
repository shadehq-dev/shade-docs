import { resolve } from 'node:path'
import { defineCollection, defineContentConfig, z } from '@nuxt/content'

/**
 * Every page is the Markdown in `content/`. This replaces Docus' own collections so the home page and the sections
 * are separate; the names `docs` and `landing` are the ones Docus' pages query. Each section folder's
 * `.navigation.yml` gives its sidebar title and icon. The decision records are not here: they stay in the `shade`
 * repository, next to the code they explain (markdown.ts drops links that leave `content/`).
 */
const cwd = resolve(import.meta.dirname, 'content')

export default defineContentConfig({
  collections: {
    landing: defineCollection({
      type: 'page',
      source: { cwd, include: 'index.md' }
    }),
    docs: defineCollection({
      type: 'page',
      source: { cwd, include: '**/{*.md,.navigation.yml}', exclude: ['index.md'] },
      schema: z.object({
        links: z.array(z.object({ label: z.string(), icon: z.string(), to: z.string(), target: z.string().optional() })).optional()
      })
    })
  }
})
