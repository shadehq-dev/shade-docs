# Guide

Everything SHADE can do, feature by feature. Every page follows the same outline:

- *What users can do*, *Who may do it*, *In the admin* and *On the website*: the feature as editors, admins and
  visitors meet it.
- *Rules and limits*: the exact behaviour, such as sizes, checks and what happens in edge cases.
- *For developers*: where the feature's code and tests are: the `README.md` beside the code, in the `shade` repository
  or the plugin's own, which lists its folders, services, tables, API routes, admin screens and tests.
- *Open points*: known gaps and inconsistencies. [Known issues](../4.project/2.known-issues.md) lists the open
  bugs.

The pages are written from the code and updated in a pull request paired with the feature's.

## The sidebar

The admin's sidebar holds the content screens at the top and the **Admin** screens (theme, users, roles, API tokens,
plugins, email, payments, visitors, personal data, audit log, errors, settings) in a group at the bottom. Plugins' own screens
are under **Extensions**. Groups open and close; the browser remembers which are open. Until someone changes that, the
content groups are open and **Admin** is closed, so everything fits a laptop screen. The group of the screen being
shown opens by itself. **Search** (Ctrl+K) finds every screen, also those in closed groups.

## About SHADE

**About SHADE** in the user menu (`/about`) shows, to everyone signed in:
- the version that runs, and that it is free to use, change and host under the Apache License 2.0, while the name and
  the logo stay RG Digital's ([Licence](../1.getting-started/5.licence.md));
- the `NOTICE` text, read from the running build, so a changed copy that keeps the file shows it too;
- the open-source packages the build carries, each with its licence, with a search box. A development server has no
  such list: it comes with a built image.

## Layers

Every feature belongs to one of three layers:

- **Core**: what every site needs, always there.
- **Capability**: something core gives plugins to build on, such as email or payments, set up once on its own screen.
  It stays dormant until something uses it.
- **Plugin**: an optional feature that an admin switches on and off per client.

## Content

| Feature | What | Layer |
| --- | --- | --- |
| [Collections and entries](1.content/1.collections.md) | Content types (pages, posts, plugin collections), their lists and the entry editor | Core |
| [Field types](1.content/2.fields.md) | The 18 kinds of field a collection is made of | Core |
| [Drafts, publishing and history](1.content/3.versions.md) | Drafts, publish, versions, comparing and restoring | Core |
| [Languages](1.content/4.languages.md) | Content in several languages; the admin in Dutch and English | Core |
| [Data sources](1.content/5.data-sources.md) | Lists of items on pages, and their sources | Core |

## The website (plugin)

| Feature | What | Layer |
| --- | --- | --- |
| [Website](6.plugins/6.website/1.website.md) | The website plugin: installing it, its settings, what it adds | Plugin |
| [Pages and posts](6.plugins/6.website/2.pages.md) | Building pages from elements and components; posts with pages of their own | Plugin |
| [Header and footer](6.plugins/6.website/3.header-and-footer.md) | Navigation and footer | Plugin |
| [Theme](6.plugins/6.website/4.theme.md) | Colours, fonts, sizes and web fonts | Plugin |
| [Redirects](6.plugins/6.website/5.redirects.md) | Old addresses that lead to new ones | Plugin |
| [Builds](6.plugins/6.website/6.builds.md) | Rebuilding the site, and its builds | Plugin |

## Website and publishing

| Feature | What | Layer |
| --- | --- | --- |
| [The website](3.website-and-publishing/1.website.md) | The static site, its pages, search, sitemap and SEO | Core |
| [Site settings](3.website-and-publishing/4.site-settings.md) | Site name, address, SEO defaults, time zone, languages | Core |
| [Media](1.content/6.media.md) | Images and documents, variants, focal point, storage | Core |
| [Publishing and preview](3.website-and-publishing/2.publishing.md) | Rebuilds after publishing, previews of drafts | Core |
| [User accounts](3.website-and-publishing/3.visitors.md) | Users signing in, personal pages | Capability |

## Users, security and privacy

| Feature | What | Layer |
| --- | --- | --- |
| [Team and roles](4.users-and-security/1.users.md) | Admins, editors and AI users; what each may do | Core |
| [Signing in](4.users-and-security/2.sign-in.md) | Passwords, two-factor, passkeys | Core |
| [API tokens](4.users-and-security/3.api-tokens.md) | Tokens for site builds and AI clients | Core |
| [Audit log](4.users-and-security/4.audit.md) | Who changed what, when | Core |
| [Errors and security alerts](4.users-and-security/9.errors.md) | The error log, errors from sites, alert emails to admins | Core |
| [Request protection](4.users-and-security/5.protection.md) | Rate limits, idempotency, webhook signatures | Core |
| [Personal data](4.users-and-security/6.privacy.md) | One person's data: look up, export, delete | Core |
| [Data retention](4.users-and-security/7.retention.md) | Personal data deleted after a period per kind | Core |
| [Consent banner](4.users-and-security/8.consent.md) | Asks visitors before plugins load what needs consent | Core |

## Services

| Feature | What | Layer |
| --- | --- | --- |
| [Email](5.services/1.email.md) | SMTP or Brevo, test email, log | Capability |
| [Forms](5.services/2.forms.md) | The form builder and its submissions | Capability |
| [Payments](5.services/3.payments.md) | Mollie checkout and refunds | Capability |
| [Calendars](5.services/4.scheduling.md) | Opening hours and free time slots | Core |

## Plugins

| Feature | What | Layer |
| --- | --- | --- |
| [Plugins](6.plugins/1.managing.md) | Switching plugins on and off, settings, the guided turn-off, uninstall | Core |
| [Appointments](6.plugins/2.appointments.md) | Visitors book a time | Plugin |
| [Shop](6.plugins/3.shop.md) | Products, cart, checkout, orders | Plugin |
| [Analytics](6.plugins/5.analytics.md) | Cookie-free page view counts | Plugin |
| [Services](6.plugins/7.services.md) | The client's own programs beside the instance, approved by an admin, each with a token of its own | Core |

## AI

| Feature | What | Layer |
| --- | --- | --- |
| [AI assistants (MCP)](7.ai/1.assistants.md) | AI clients editing drafts, and reviewing what they changed | Core |
| [Connecting an AI assistant](7.ai/2.connecting.md) | Setting up an AI user, a token and the MCP client | Core |

