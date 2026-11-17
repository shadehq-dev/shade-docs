// SHADE's component overrides, generated from shade-brand/tokens.json with the colours in shade-theme.css; the admin has
// the same copy (apps/admin/app/shade-theme.app-config.ts).
import { shadeUi } from './shade-theme.app-config'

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
  ui: shadeUi
})
