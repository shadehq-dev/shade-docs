// Nuxt UI's "Mono" theme preset, as in the admin (apps/admin/app/app.config.ts); the colours are in app.css.
const subtle = { defaultVariants: { variant: 'subtle' as const } }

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
    colors: {
      neutral: 'neutral'
    },
    input: subtle,
    select: subtle,
    textarea: subtle,
    selectMenu: subtle,
    inputMenu: subtle,
    inputNumber: subtle,
    inputTags: subtle,
    inputDate: subtle,
    inputTime: subtle,
    pinInput: subtle
  }
})
