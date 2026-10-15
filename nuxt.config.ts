import { prepareDocsMarkdown } from './markdown'

/**
 * SHADE's documentation site: Docus (Nuxt + Nuxt UI + Nuxt Content) over the Markdown in `content/` (see
 * content.config.ts). A static build (`pnpm generate`) published as a Worker's static assets (wrangler.jsonc) behind
 * Cloudflare Access; content/3.developers/4.docs-site.md describes the setup.
 */
export default defineNuxtConfig({
  extends: ['docus'],
  site: {
    name: 'SHADE',
    url: 'https://shade-docs.rg-digital.dev'
  },
  hooks: {
    // Titles out of the body, relative links absolute (markdown.ts). The id is `<collection>/<path in content/>`.
    'content:file:beforeParse'(ctx) {
      if (!ctx.file.id.endsWith('.md')) return
      ctx.file.body = prepareDocsMarkdown(ctx.file.body, ctx.file.id.slice(ctx.file.id.indexOf('/') + 1))
    }
  },
  // Private documentation behind Cloudflare Access: no indexing, no MCP endpoint, no generated share images.
  llms: { domain: 'https://shade-docs.rg-digital.dev', title: 'SHADE', description: 'SHADE documentation' },
  mcp: { enabled: false },
  ogImage: { enabled: false },
  // Always plain static files. On Cloudflare's build (WORKERS_CI) Nitro would otherwise pick its Workers preset,
  // switch Nuxt Content to a D1 database and redirect wrangler to a server entry that a static build never has.
  nitro: { preset: 'static' },
  robots: { groups: [{ userAgent: '*', disallow: ['/'] }] }
})
