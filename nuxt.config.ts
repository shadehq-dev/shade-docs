import { prepareDocsMarkdown } from './markdown'

/**
 * SHADE's documentation site: Docus (Nuxt + Nuxt UI + Nuxt Content) over the Markdown in `content/` (see
 * content.config.ts). A static build (`pnpm generate`) published as a Worker's static assets (wrangler.jsonc), open to
 * everyone since 18 November 2026; content/6.contributing/2.docs-site.md describes the setup.
 */
export default defineNuxtConfig({
  extends: ['docus'],
  // The flat mark as favicon, ink or white with the browser's colour scheme (Docus adds /favicon.ico as the fallback).
  app: { head: { link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }] } },
  site: {
    name: 'SHADE',
    url: 'https://docs.shadehq.dev'
  },
  hooks: {
    // Titles out of the body, relative links absolute (markdown.ts). The id is `<collection>/<path in content/>`.
    'content:file:beforeParse'(ctx) {
      if (!ctx.file.id.endsWith('.md')) return
      ctx.file.body = prepareDocsMarkdown(ctx.file.body, ctx.file.id.slice(ctx.file.id.indexOf('/') + 1))
    }
  },
  // Public: Docus's defaults let crawlers in, list every page in sitemap.xml and render a share image per page at
  // build time. No MCP endpoint: it is a server route, and these docs are static files (llms.txt serves AI tools).
  llms: { domain: 'https://docs.shadehq.dev', title: 'SHADE', description: 'SHADE documentation' },
  mcp: { enabled: false },
  // Always plain static files. On Cloudflare's build (WORKERS_CI) Nitro would otherwise pick its Workers preset,
  // switch Nuxt Content to a D1 database and redirect wrangler to a server entry that a static build never has.
  nitro: { preset: 'static' }
})
