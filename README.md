<picture><source media="(prefers-color-scheme: dark)" srcset="public/brand/shade-logo-white.svg"><img src="public/brand/shade-logo-ink.svg" alt="SHADE" height="40"></picture>

# shade-docs

The documentation of [SHADE](https://github.com/shadehq-dev/shade), the system businesses and organisations run their
website, shop and bookings on, and of its official modules. Every page is Markdown in `content/` and reads fine on GitHub; the same pages
are built into a docs site (published at https://docs.shadehq.dev).

> **Status: pre-release.** SHADE is under active development and not ready for production use yet; the docs describe
> it as it is on `main`.

- `content/`: every page. Start (introduction, features, glossary), Run SHADE (with Coolify or without), the guide (one
  page per feature), the developer pages (architecture, collections, modules, frameworks), security, contributing
  (reading the code, these docs), and the project's roadmap, known issues and changelog.
- The site itself: [Docus](https://docus.dev) (Nuxt, Nuxt UI and Nuxt Content) at the root: `nuxt.config.ts`,
  `content.config.ts`, `app/`, and `markdown.ts` (what the site changes in a page before parsing, with its tests).

The decision records are not here: they stay in the `shade` repository (`docs/decisions/`), next to the code.

## Running the docs site locally

Node 26 or later (`.node-version` has the one the site is built with) and pnpm (the version in `package.json`'s
`packageManager`; `npm install -g pnpm@<version>`, since Node 26 has no corepack).

```sh
pnpm install
pnpm dev        # http://localhost:3100, follows edits in content/
pnpm generate   # the static site in .output/public
pnpm test       # test/: markdown.test.ts, reference.test.ts, links.test.ts, checks/diagrams.test.ts and more
pnpm links      # every link leads to a page or a file (links.ts; in pnpm test too)
pnpm reference:check  # public/openapi.json and data/sdk-contract.json are what ../shade has today (in pnpm test too)
```

How to write a page, and how the site is set up: `content/6.contributing/2.docs-site.md`.

## Docs and code together

A change to what users can do, or to a feature's code or tests, comes as two pull requests: one here and one in
`shade` (or a module's repository), each linking the other, merged together. Ticking a roadmap step off is part of
that step's pull request here. Check this repository out next to `shade`, as `../shade-docs`.

## Contributing and security

Issues about the docs are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md). Pull requests from outside the team are not accepted. Report a vulnerability privately, never in a public issue: see
[SECURITY.md](SECURITY.md).

## Licence

The documentation is under the Apache License 2.0, like SHADE: see `LICENSE` and `NOTICE`.

RG Digital made the name SHADE and its logo: see [BRAND.md](https://github.com/shadehq-dev/shade/blob/main/BRAND.md).
