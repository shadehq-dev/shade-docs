---
title: Home
description: What SHADE can do, how it is built and how to run it.
---

::u-page-hero
#title
SHADE

#description
Self-Hostable Adaptive Data Engine. It runs underneath client systems: accounts, permissions, the admin, the API,
the audit log and security are built in; each project adds a plugin and a frontend. Website editing is one optional
plugin: pages are edited in the admin and rendered by a
fully static Astro site. Each client gets their own instance and owns it outright: no licence keys, no external
services, and any competent developer can take it over.

These pages are written in the `shade-docs` repository, changed together with the code, and published from `main`.

#links
  :::u-button
  ---
  to: /start/introduction
  size: xl
  trailing-icon: i-lucide-arrow-right
  ---
  Get started
  :::

  :::u-button
  ---
  to: /guide
  size: xl
  color: neutral
  variant: subtle
  ---
  Browse the guide
  :::
::

::u-page-section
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
    to: /guide
    icon: i-lucide-book-open
    title: Guide
    description: "Every feature: what users can do, who may do it, the screens and the rules."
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
