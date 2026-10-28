<picture><source media="(prefers-color-scheme: dark)" srcset="public/brand/shade-logo-white.svg"><img src="public/brand/shade-logo-ink.svg" alt="SHADE" height="40"></picture>

# shade-docs

The documentation of [SHADE](https://github.com/shadehq-dev/shade), which runs underneath client systems,
and of its official plugins. Every page is Markdown in `content/` and reads fine on GitHub; the same pages
are built into a docs site (for now published behind Cloudflare Access, not yet open to everyone).

> **Status: pre-release.** SHADE is under active development and not ready for production use yet; the docs describe
> it as it is on `main`.

- `content/`: every page. Getting started (setting up an instance, with Coolify or without), the guide (one page per
  feature), the developer pages (architecture, collections, plugins, frameworks, reading the code), security, and the
  project's roadmap and known issues.
- The site itself: [Docus](https://docus.dev) (Nuxt, Nuxt UI and Nuxt Content) at the root: `nuxt.config.ts`,
  `content.config.ts`, `app/`, and `markdown.ts` (what the site changes in a page before parsing, with its tests).

The decision records are not here: they stay in the `shade` repository (`docs/decisions/`), next to the code.

## Running the docs site locally

Node 22.22.3 or later (or 24.15 and later; `.node-version` has the one the site is built with) and pnpm (the version
in `package.json`'s `packageManager`; `corepack enable` picks it).

```sh
pnpm install
pnpm dev        # http://localhost:3100, follows edits in content/
pnpm generate   # the static site in .output/public
pnpm test       # markdown.test.ts
```

How to write a page, and how the site is set up: `content/3.developers/4.docs-site.md`.

## Docs and code together

A change to what users can do, or to a feature's code or tests, comes as two pull requests: one here and one in
`shade` (or a plugin's repository), each linking the other, merged together. Ticking a roadmap step off is part of
that step's pull request here. Check this repository out next to `shade`, as `../shade-docs`.

## Contributing and security

Issues about the docs are welcome; pull requests from outside are not accepted yet. See
[CONTRIBUTING.md](CONTRIBUTING.md). Report a vulnerability privately, never in a public issue: see
[SECURITY.md](SECURITY.md).

## Licence

The documentation is under the Apache License 2.0, like SHADE: see `LICENSE` and `NOTICE`.

The name SHADE and its logo belong to RG Digital and are not covered by the licence: see [TRADEMARKS.md](https://github.com/shadehq-dev/shade/blob/main/TRADEMARKS.md).
