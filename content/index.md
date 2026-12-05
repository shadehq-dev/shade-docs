---
title: Home
description: "SHADE is the source of truth for a business: its customers, bookings, orders and content, with sign-in, permissions and privacy built in. How to use it, set it up and build on it."
---

::u-page-hero
---
ui:
  wrapper: text-left
  headline: font-mono text-xs font-medium uppercase tracking-wider text-muted
  title: max-w-3xl text-4xl sm:text-6xl tracking-tighter
  description: max-w-2xl
  links: w-full max-w-xl justify-start gap-y-4
---
#headline
SHADE documentation

#title
SHADE is the source of truth for a business.

#description
Its customers, bookings, orders and content, with sign-in, permissions and privacy built in. Build its website, app or
tools on top, and write only what's particular to that business. If you change developer or hosting, you take all of it
with you. These pages cover working in the admin, setting SHADE up and building on it, and
[our approach](/start/our-approach) explains why we made it.

SHADE is young: [0.1.0-next.2](/project/changelog) is a pre-release, and 0.1.0 isn't out yet.

#links
  :u-content-search-button{label="Search the docs" size="xl" :collapsed="false" class="w-full"}

  :::div{class="flex flex-wrap items-center gap-2 text-sm text-muted"}
  Often looked up:
  :u-button{to="/start/try-it-locally" label="Try it locally" size="sm" variant="outline" color="neutral"}
  :u-button{to="/guide/website/visual-editor" label="The visual editor" size="sm" variant="outline" color="neutral"}
  :u-button{to="/run/updating-and-backups" label="Backups" size="sm" variant="outline" color="neutral"}
  :u-button{to="/developers/modules" label="Writing a module" size="sm" variant="outline" color="neutral"}
  :::
::

::u-page-section
---
title: Where to start
ui:
  container: py-12 sm:py-16 lg:py-16
  header: text-left
  title: text-left text-2xl sm:text-3xl lg:text-4xl
  description: text-left
---
  :::u-page-grid{class="lg:grid-cols-2"}
    ::::u-page-card
    ---
    title: I work in the admin
    description: "For admins and editors: pages, content, media, bookings and orders. No code, no servers."
    ---
    1. [Concepts](/start/concepts): modules, the team, the website and its site.
    2. [The visual editor](/guide/website/visual-editor): building a page from elements and components.
    3. [Publishing](/guide/publishing/publishing): drafts, reviews and what goes live when.

    [The full guide](/guide)
    ::::

    ::::u-page-card
    ---
    title: I run or build on SHADE
    description: "For whoever sets up a server for a business, or writes a module or a frontend: the code itself too."
    variant: subtle
    ---
    1. [Try it locally](/start/try-it-locally): the admin and the API in about five minutes.
    2. [Setting up an instance](/run/coolify): Coolify, its services and domains, and the first admin.
    3. [Writing a module](/developers/modules): tables, routes, admin screens and permissions.

    [Architecture](/developers/architecture)
    ::::
  :::
::

::u-page-section
---
title: SHADE on your own machine
orientation: horizontal
ui:
  container: py-12 sm:py-16 lg:py-16
  header: text-left
  title: text-left text-2xl sm:text-3xl lg:text-4xl
  description: text-left
---
#description
The admin and the API, with Postgres and Redis in Docker. It takes about five minutes and needs Node, pnpm and
Docker, and no account anywhere. Then open `http://localhost:3000` and sign in with the account you just made.
[The full walkthrough](/start/try-it-locally) says what each step does and what to do when one fails.

#default
  ```bash
  git clone https://github.com/shadehq-dev/shade.git
  cd shade
  pnpm install
  docker compose up -d --wait postgres redis
  pnpm db:migrate
  pnpm create-admin
  pnpm dev
  ```
::

::u-page-section
---
title: Common tasks
ui:
  container: py-12 sm:py-16 lg:py-16
  header: text-left
  title: text-left text-2xl sm:text-3xl lg:text-4xl
  description: text-left
---
  :::u-page-grid
    ::::u-page-card
    ---
    to: /guide/website/pages
    icon: i-lucide-file-plus
    title: Add a page
    description: And put it in the site's navigation.
    ---
    ::::

    ::::u-page-card
    ---
    to: /guide/ai/connecting
    icon: i-lucide-bot
    title: Connect an AI assistant
    description: It writes drafts over MCP; a person reviews them.
    ---
    ::::

    ::::u-page-card
    ---
    to: /guide/content/languages
    icon: i-lucide-languages
    title: Add a language
    description: Translate pages and content.
    ---
    ::::

    ::::u-page-card
    ---
    to: /run/coolify
    icon: i-lucide-server
    title: Set up an instance
    description: On Coolify or on a server of your own.
    ---
    ::::

    ::::u-page-card
    ---
    to: /run/updating-and-backups
    icon: i-lucide-database-backup
    title: Update and back up
    description: Releases, backups and restoring one.
    ---
    ::::

    ::::u-page-card
    ---
    to: /developers/modules
    icon: i-lucide-puzzle
    title: Write a module
    description: From the template to its admin screens.
    ---
    ::::
  :::
::

::u-page-section
---
title: Official modules
ui:
  container: py-12 sm:py-16 lg:py-16
  header: text-left
  title: text-left text-2xl sm:text-3xl lg:text-4xl
  description: text-left
---
#description
Each one is switched on per instance: [turning modules on and off](/guide/modules/managing).

#default
  :::u-page-grid{class="sm:grid-cols-2 lg:grid-cols-5"}
    ::::u-page-card
    ---
    to: /guide/website/website
    title: Website
    description: Pages, the visual editor and a static site.
    ---
    ::::

    ::::u-page-card
    ---
    to: /guide/modules/shop
    title: Shop
    description: Products, orders, payments and VAT.
    ---
    ::::

    ::::u-page-card
    ---
    to: /guide/modules/appointments
    title: Appointments
    description: Services, free times and bookings.
    ---
    ::::

    ::::u-page-card
    ---
    to: /guide/modules/analytics
    title: Analytics
    description: Visits and goals, without cookies.
    ---
    ::::

    ::::u-page-card
    ---
    to: /guide/modules/error-forwarding
    title: Error forwarding
    description: Errors to an error server of your own.
    ---
    ::::
  :::
::

::u-page-section
---
title: The project
ui:
  container: py-12 sm:py-16 lg:py-16
  header: text-left
  title: text-left text-2xl sm:text-3xl lg:text-4xl
  description: text-left
---
  :::u-page-grid{class="sm:grid-cols-2 lg:grid-cols-5"}
    ::::u-page-card
    ---
    to: /project/roadmap
    title: Roadmap
    description: What comes next.
    variant: subtle
    ---
    ::::

    ::::u-page-card
    ---
    to: /project/changelog
    title: Changelog
    description: What changed in each release.
    variant: subtle
    ---
    ::::

    ::::u-page-card
    ---
    to: /project/decisions
    title: Decisions
    description: Why SHADE is built the way it is.
    variant: subtle
    ---
    ::::

    ::::u-page-card
    ---
    to: /project/known-issues
    title: Known issues
    description: What doesn't work yet.
    variant: subtle
    ---
    ::::

    ::::u-page-card
    ---
    to: /security/reporting
    title: Report a vulnerability
    description: Privately, first.
    variant: subtle
    ---
    ::::
  :::
::
