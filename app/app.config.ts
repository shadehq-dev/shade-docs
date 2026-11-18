// SHADE's component overrides, generated from shade-brand/tokens.json with the colours in shade-theme.css; the admin has
// the same copy (apps/admin/app/shade-theme.app-config.ts).
import { shadeUi } from './shade-theme.app-config'

// The reading type of a docs page in SHADE's design language (shade-brand/tokens.json, type.groups), over Docus's and
// Nuxt UI's prose, which these classes merge into. Values are the tokens' only.
// Mono `label`: 12 px (xs), 500, uppercase, 0.06em, muted. For eyebrows and table headers.
const label = 'font-mono text-xs uppercase tracking-[0.06em] font-medium text-muted'
// Display `page-title`'s weight and tracking for the page title, at the scale's docs steps: 3xl narrow, 4xl wide.
const pageTitle = 'font-semibold tracking-[-0.035em]'
// Mono `code`: 14 px (sm) on 20 px, 400.
const code = 'font-mono text-sm font-normal'

export default defineAppConfig({
  seo: {
    title: 'SHADE docs',
    titleTemplate: '%s · SHADE docs'
  },
  header: {
    title: 'SHADE docs',
    // The brand's logo files (shade-brand): ink on light, white on dark; the favicon is the flat mark.
    logo: {
      light: '/brand/shade-logo-ink.svg',
      dark: '/brand/shade-logo-white.svg',
      alt: 'SHADE',
      favicon: '/favicon.svg'
    }
  },
  // The top-level folders of content/ (Start, Run SHADE, Guide, Developers, Security, Contributing, Project) as tabs under the header.
  navigation: {
    sub: 'header'
  },
  ui: {
    ...shadeUi,
    pageHeader: { slots: { headline: label, title: pageTitle } },
    prose: {
      h1: { slots: { base: pageTitle } },
      // Text `h2`: 24 px (2xl), 600, -0.01em.
      h2: { slots: { base: 'font-semibold tracking-[-0.01em]' } },
      h3: { slots: { base: 'font-semibold' } },
      h4: { slots: { base: 'font-semibold' } },
      code: { base: code },
      pre: { slots: { base: code } },
      th: { base: label }
    }
  }
})
