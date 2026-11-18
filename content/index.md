---
title: Home
description: What SHADE can do, how it is built and how to run it.
---

::u-page-hero
#title
SHADE

#description
Self-Hosted Adaptive Data Engine. It runs underneath client systems: accounts, permissions, the admin, the API,
the audit log and security are built in; each project adds a plugin and a frontend. Website editing is one optional
plugin: pages are edited in the admin and rendered by a fully static Astro site. Each business gets an instance of its
own and owns it outright: no licence keys, and any competent developer can take it over. SHADE needs no outside
service to run; every outside call is the business's choice.

#links
  :::u-button
  ---
  to: /guide
  size: xl
  trailing-icon: i-lucide-arrow-right
  ---
  For admins and editors
  :::

  :::u-button
  ---
  to: /start/try-it-locally
  size: xl
  color: neutral
  variant: subtle
  trailing-icon: i-lucide-arrow-right
  ---
  For developers and operators
  :::
::

::u-page-section
---
title: For admins and editors
description: Working in the admin. No code, no servers.
---
  :::u-page-grid
    ::::u-page-card
    ---
    to: /start/concepts
    icon: i-lucide-lightbulb
    title: Concepts
    description: "The ideas behind SHADE: plugins, the team and users, the website and its site, tokens."
    ---
    ::::

    ::::u-page-card
    ---
    to: /guide
    icon: i-lucide-book-open
    title: Guide
    description: "Every feature: what you can do, who may do it, the screens and the rules."
    ---
    ::::

    ::::u-page-card
    ---
    to: /guide/website/visual-editor
    icon: i-lucide-pen-tool
    title: The visual editor
    description: "Building pages from elements and components, styling and publishing them."
    ---
    ::::

    ::::u-page-card
    ---
    to: /guide/ai/connecting
    icon: i-lucide-bot
    title: Connecting an AI assistant
    description: "Letting an AI assistant write drafts over MCP, with a person reviewing."
    ---
    ::::
  :::
::

::u-page-section
---
title: For developers and operators
description: Running instances, building frontends and plugins, and the code itself.
---
  :::u-page-grid
    ::::u-page-card
    ---
    to: /start/try-it-locally
    icon: i-lucide-rocket
    title: Try it locally
    description: "SHADE on your own machine in a few minutes: the admin and the API, with Postgres and Redis in Docker."
    ---
    ::::

    ::::u-page-card
    ---
    to: /run/coolify
    icon: i-lucide-server
    title: Setting up an instance
    description: "Running a client instance on Coolify: services, domains, settings and the first admin."
    ---
    ::::

    ::::u-page-card
    ---
    to: /developers/architecture
    icon: i-lucide-layers
    title: Architecture
    description: "The runtime picture, packages, dependency rules and how a request flows."
    ---
    ::::

    ::::u-page-card
    ---
    to: /developers/plugins
    icon: i-lucide-puzzle
    title: Writing a plugin
    description: "Adding a switchable feature: tables, routes, admin screens, starter components and permissions."
    ---
    ::::
  :::
::
