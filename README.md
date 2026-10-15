# shade-docs

The documentation of [SHADE](https://github.com/shadecms/shade), the self-hosted, block-based CMS, and of its official
plugins: the site published at `https://shade-docs.rg-digital.dev` (behind Cloudflare Access).

- `content/`: every page, as Markdown. Getting started, the guide (one page per feature), the developer pages, and the
  project's roadmap and known issues.
- The site itself: [Docus](https://docus.dev) (Nuxt, Nuxt UI and Nuxt Content) at the root: `nuxt.config.ts`,
  `content.config.ts`, `app/`, and `markdown.ts` (what the site changes in a page before parsing, with its tests).

The decision records are not here: they stay in the `shade` repository (`docs/decisions/`), next to the code.

## Running it locally

Node 22.12 or later and pnpm (the version in `package.json`'s `packageManager`; `corepack enable` picks it).

```sh
pnpm install
pnpm dev        # http://localhost:3100
pnpm generate   # the static site in .output/public
pnpm test
```

## Docs and code together

A change to what users can do, or to a feature's code or tests, comes as two pull requests: one here and one in
`shade` (or a plugin's repository), each linking the other, merged together. Ticking a roadmap step off is part of
that step's pull request here. Check this repository out next to `shade`, as `../shade-docs`.

How to write a page, and how the site is set up on Cloudflare: `content/3.developers/4.docs-site.md`.
