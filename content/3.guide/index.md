# Guide

Everything SHADE can do, feature by feature, for the people who work in the admin: admins and editors. It needs no
code and no access to the server. Running an instance is in [Run SHADE](../2.run/1.coolify.md), and building on SHADE
in [Developers](../4.developers/1.architecture.md).

Every page follows the same outline:

- *What users can do*, *Who may do it*, *In the admin* and *On the website*: the feature as editors, admins and
  visitors meet it.
- *Rules and limits*: the exact behaviour, such as sizes, what is refused and what happens in edge cases.
- *For developers*: one line naming where the feature's code and tests are described, for developers.
- *Limitations*: what the feature does not do yet, where a page has any. [Known issues](../7.project/2.known-issues.md)
  lists the open bugs.

The pages are written from the code and updated together with it.

## The dashboard

The dashboard is a set of modules: core's greeting with quick actions, **Waiting for you** (what waits for review, and what plugins add,
such as unread form submissions), **Edited lately** (the ten entries changed last, by anyone, with who changed each and when;
only entries you may open, never one in the trash) and, with the editorial plugin, **Waiting for review** and **Scheduled and waiting** (added
from the list), and the
plugins' (the website's pages waiting to be published and its builds, the shop's orders to ship, the appointments
coming up, the analytics' visits). Each module is small (a third of a wide screen), medium (half) or wide
(the whole width); on a phone each takes the whole width. Until someone arranges it, it shows every module the plugins
put on it by default. A module you may not see, or of a plugin that is off, is left out (and kept, for when it is back).

**Customize** (top right) arranges it: **Add a module** lists what you can add, each with what it shows; each module in
the list has its size (among those it allows), **Move up** and **Move down** (or drag it), its settings when it has any,
and **Remove**. The dashboard below shows the result as you go. **Save** keeps it as yours; an admin can **Save as default
for everyone**, the layout everyone without their own starts from; **Reset to the default** drops your own. Leaving with
changes unsaved asks first.

## The sidebar

![The admin's dashboard: pages waiting to be published, recently edited pages and the site's last build, with the sidebar on the left](/screenshots/dashboard.png)

The admin has two places. **The sidebar** holds daily work: **Home** (the dashboard), then the work in sections,
always in the same order: **Inbox**, **Content**, **Customers**, **Sales**, **Bookings**, **Website** and
**Insights**. A section shows only when it holds something you may open: **Customers** needs the right to read
personal data, and a section nobody has put a screen in stays hidden. Every section is one row
with an arrow and opens a view of its own (see the views below), so the sidebar's top level stays short: search,
**Home**, the **Inbox**, a row per section and, last, **More**, above the foot. The **Inbox** is a single row, with the total of what waits for you. It opens
one list, newest first, of the AI's changes nobody has reviewed yet, the forms plugin's unread submissions, the orders
to ship of the commerce plugin and, with the [editorial plugin](6.plugins/11.editorial.md), the review requests you
may decide. Each source is a filter with its own count, a row opens what it names, and **See all** opens the source's
own screen. *Nothing waits for you.* means the list is empty. **Content** has **Media**, **AI changes**, **Form
submissions**, **Reviews** and the collections that name no section, each group of them a row with an arrow inside
Content's view. **Customers** has contacts, accounts and organisations. Official plugins place their own screens:
**Orders** and **Products** in **Sales**, **Appointments** in **Bookings**, the pages, menu, footer, theme and builds
of the website plugin in **Website**, and **Analytics** in **Insights**. A plugin that names no section has
its screens in **More**, a row that opens a view with one heading per plugin (or per group the plugin names) over its
links; it shows only when some plugin has such a screen. Choosing a row with an arrow replaces the list with its own view: **Back** and its name at the top, then its links, while the
search and the foot stay where they are. Views nest: the collections of a plugin are a row inside Content, and
choosing that row opens the group's view, with **Back** returning to Content. **Back** or Escape goes up one level at
a time. Open a screen inside a section, **More** or a group and the sidebar shows the deepest view that holds it; back
at the list, each row on the way is marked as current. A row shows a dot when something waits inside it; the number is
on the link itself and on the Inbox. Search finds every screen. In the collapsed sidebar, which shows only icons, the
icon of a section, **More** or a group opens its links beside it, with a group inside Content as a sub-heading over its
own links.

Pages you open every day can sit right under the **Inbox**. On a page inside a section (**Organisations**, say), the
pin button in the top bar is named **Pin Organisations**; press it and the page gets a row of its own at the top level,
with its icon, in the order you pinned it. The button stays the same and shows as pressed, and pressing it again takes
the row off. Pins are yours alone: nobody else sees them, and they follow you to another browser. You can pin up to
eight pages. A pinned row also shows in the collapsed sidebar and in the phone's menu, and the page stays in its
section and in search. If you can no longer open a pinned page, or its plugin is switched off, its row is left out. It
keeps its place until you pin something new while the list is full; then the hidden pin gives up its place.

The foot of the sidebar stays in place while the rest scrolls: **Trash**, **Settings** and your account. **Settings**
opens the settings area at its home, **All settings**: every settings screen you may open as a card, with a filter
field at the top, so typing "vat" or "tokens" leaves just that card. The settings menu takes the sidebar's place, with
**Back to work** and **All settings** at its top, in five groups: **Your business** (General: the site's settings,
languages, SEO, other frontends, data retention and security alerts; locations, VAT rates and email), **Team and
access** (team, roles, API tokens), **Connections** (webhooks, channels, client programs), **Plugins** (the Plugins
screen, then the settings of each plugin that is on, and untrusted plugins' pages) and **Records and safety**
(personal data, audit log, errors, system status). Only what you may open is listed; with nothing to open, there is
no Settings link. **Search** (Ctrl+K, below) finds every screen of both places.

On a phone the menu button at the top left opens the menu from the left edge, full height: the place you are in (work
or settings), with the Trash, Settings, **View site** and your account at its foot.

A bar along the bottom of a phone's screen keeps the places you use most under your thumb. **Home** and **Inbox**
(with the number of what waits) open those screens, and **Content** opens a sheet from the bottom with what the
Content section holds for you, such as your collections and **Media**. **Search** opens search, and **Menu** opens the
whole menu. The tab of the place you are in is highlighted. Inbox and Content are left out when you have nothing
there, and a screen that fills the whole window, such as the page editor, has no bottom bar.

## Search and keyboard shortcuts

**Search** (Ctrl+K, or ⌘K on a Mac) finds screens and the things in them. Type a screen's name, or a word you would
use for it: *customer* (*klant* in Dutch) finds Contacts, *VAT* (*btw*) finds VAT rates and *invoice* finds the shop's
orders. Each card of the site's settings (Languages, Default SEO, Other frontends, Data retention, Security alerts) is
found too, and opens at its place.

From two letters on, search also looks inside: entries (drafts too) by their title or text, contacts by their
address, and what plugins find, such as the shop's orders by number, name or email. Each kind is a group of up to five
results, and choosing one opens it. A plugin that takes too long to answer is left out rather than keeping you
waiting, and one that fails says so in one line.

Under **Create**, search offers what you may make: a new entry in each collection you may add to, **Add a team
member** and **Upload media**. Each opens the screen where you do it; nothing is made from search itself.

Press `?` to see the keyboard shortcuts, or choose **Keyboard shortcuts** in your account menu. `g` then `h` goes to
Home, `g` then `m` to Media, `g` then `s` to the general settings and `g` then `u` to the team, each only when you may
open that screen. Escape closes a dialog or search. Shortcuts don't fire while you type in a field.

## The top bar

Every screen, core's and the plugins', starts with the same bar. On the left it says where you are: the section or
settings group, then the screen above this one as a link, so a contact reads *Customers › Contacts* above its address
and **Contacts** takes you back to the list. On a phone, where that line has no room, it becomes one arrow, **Back to
Contacts**. Then come the screen's title and its own buttons, and on the right three that never move: **Search** (the
same as Ctrl+K), the bell, which lists the Inbox's sources that have something waiting, each with its count and
opening the Inbox at it (*Nothing waits for you.* when none has), with a link to the whole Inbox, and shows a dot while
anything waits, and **View site**, which opens the site's address from the general
settings in a new tab. On a phone the bar keeps the bell and leaves the rest of its room to the screen's own
buttons; search is at the top of the menu, and **View site** at its foot. A screen that fills the whole
window, such as the website plugin's page editor, has a header of its own instead.

Your account's menu at the foot of the sidebar holds **Appearance**. The admin follows your device's light or dark
setting (**System**) until you pick **Light** or **Dark**, and **System** takes you back to it. This browser keeps
the choice.

With the keyboard, the first Tab on every screen reaches **Skip to content** (*Naar de inhoud*), which goes past the
sidebar to the screen itself. After you move to another screen, a screen reader reads out its title, and focus stays
where it was. The admin's screens meet WCAG 2.1 AA, in light and dark mode; the browser tests check
them.

A screen that doesn't exist or that you may not open says so inside the admin, with the sidebar and **Back to the
dashboard**. An empty list says why and what to do next (add the first one, show what a filter hides); a search or
filter that finds nothing says what was searched, with **Clear the search** or **Clear the filters**.

Dates are in the admin's language and the site's time zone (**Settings**), whatever the browser's. Lists say how long
ago something happened ("3 hours ago"); hover over it for the exact date and time. Details, logs and scheduled times
show the exact moment. A date without a time (a date field) is the same day everywhere.

## About SHADE

**About SHADE** in the user menu (`/about`) shows, to everyone signed in:
- the version that runs, and that it is free to use, change and host under the Apache License 2.0, and that RG Digital
  made the name and the logo ([Licence](../2.run/4.licence.md));
- the `NOTICE` text, read from the running build, so a changed copy that keeps the file shows it too;
- the open-source packages the build carries, each with its licence, with a search box. A development server has no
  such list: it comes with a built image.

## Layers

Every feature belongs to one of three layers:

- **Core**: what every site needs, always there.
- **Capability**: something core gives plugins to build on, such as email or webhooks, set up once on its own screen.
  It stays dormant until something uses it.
- **Plugin**: an optional feature that an admin switches on and off per instance.

## Content

| Feature | What | Layer |
| --- | --- | --- |
| [Collections and entries](1.content/1.collections.md) | Content types (pages, posts, plugin collections), their lists and the entry editor | Core |
| [Field types](1.content/2.fields.md) | The 18 kinds of field a collection is made of | Core |
| [Drafts, publishing and history](1.content/3.versions.md) | Drafts, publish, versions, comparing and restoring | Core |
| [Languages](1.content/4.languages.md) | Content in several languages; the admin in Dutch and English | Core |
| [Data sources](1.content/5.data-sources.md) | Lists of items on pages, and their sources | Core |
| [Media](1.content/6.media.md) | Images, SVGs, fonts and documents, variants, focal point, storage | Core |
| [Trash](1.content/8.trash.md) | Deleted entries and media: Undo, restore, delete forever, emptied after 30 days | Core |

## Website

The website plugin and the site it builds. The admin shows the plugin's screens in its **Site** group.

| Feature | What | Layer |
| --- | --- | --- |
| [Website](2.website/1.website.md) | The website plugin: installing it, its settings, what it adds | Plugin |
| [Pages and posts](2.website/2.pages.md) | Pages and posts, their addresses, publishing them | Plugin |
| [The visual editor](2.website/3.visual-editor.md) | Building pages from elements and components: styles, animation, data, interactive parts | Plugin |
| [Roles and locks](2.website/4.roles-and-locks.md) | Who may design, build or only write, and what a lock keeps | Plugin |
| [Header and footer](2.website/5.header-and-footer.md) | Navigation and footer | Plugin |
| [Theme](2.website/6.theme.md) | Colours, fonts, sizes and web fonts | Plugin |
| [Redirects](2.website/7.redirects.md) | Old addresses that lead to new ones | Plugin |
| [Site settings](2.website/8.site-settings.md) | Site name, address, SEO defaults, time zone, languages | Core |
| [The site](2.website/9.the-site.md) | The static site, its pages, search, sitemap and SEO | Core |

## Publishing

| Feature | What | Layer |
| --- | --- | --- |
| [Publishing and preview](3.publishing/1.publishing.md) | Rebuilds after publishing, scheduled publishing, reviews, releases, previews of drafts | Core |
| [Builds](3.publishing/2.builds.md) | Rebuilding the site, and its builds | Plugin |

## Users, security and privacy

| Feature | What | Layer |
| --- | --- | --- |
| [Team and roles](4.people-and-security/1.team.md) | Admins, editors and AI users; what each may do | Core |
| [Accounts](4.people-and-security/2.accounts.md) | Users signing in on a site, their personal pages | Capability |
| [Signing in](4.people-and-security/3.sign-in.md) | Passwords, two-factor, passkeys | Core |
| [Identity providers](4.people-and-security/13.identity-providers.md) | The team signing in with Microsoft, Google or Keycloak | Core |
| [API tokens](4.people-and-security/4.api-tokens.md) | Tokens for site builds and AI clients | Core |
| [Audit log](4.people-and-security/5.audit.md) | Who changed what, when | Core |
| [Errors and security alerts](4.people-and-security/10.errors.md) | The error log, errors from sites, alert emails to admins | Core |
| [Request protection](4.people-and-security/6.protection.md) | Rate limits, idempotency, webhook signatures | Core |
| [Personal data](4.people-and-security/7.privacy.md) | One person's data: look up, export, delete | Core |
| [Exporting an instance](4.people-and-security/11.exporting.md) | The whole instance as one readable file, to take it elsewhere | Core |
| [Data retention](4.people-and-security/8.retention.md) | Personal data deleted after a period per kind | Core |
| [Consent banner](4.people-and-security/9.consent.md) | Asks visitors before plugins load what needs consent | Core |

## Services

| Feature | What | Layer |
| --- | --- | --- |
| [Email](5.services/1.email.md) | SMTP or Brevo, test email, log | Capability |
| [Opening hours](5.services/4.opening-hours.md) | A plugin's opening hours, closed days and repeating exceptions | Business |
| [Channels](5.services/8.channels.md) | The team's chats (Slack, Discord, Matrix, a webhook) that plugins' messages go to | Capability |

## Plugins

| Feature | What | Layer |
| --- | --- | --- |
| [Plugins](6.plugins/1.managing.md) | Switching plugins on and off, settings, the guided turn-off, uninstall | Core |
| [Appointments](6.plugins/2.appointments.md) | Visitors book a time | Plugin |
| [Shop](6.plugins/3.shop.md) | Products, cart, checkout, orders | Plugin |
| [Payments](6.plugins/8.payments.md) | Mollie checkout and refunds for the plugins that take money | Plugin |
| [Analytics](6.plugins/5.analytics.md) | Cookie-free page view counts | Plugin |
| [Error forwarding](6.plugins/6.error-forwarding.md) | Errors sent to a GlitchTip or Sentry, by rules | Plugin |
| [Editorial](6.plugins/11.editorial.md) | Scheduled publish, review requests, releases, translation state and comments | Plugin |
| [Forms](6.plugins/9.forms.md) | Forms built in the admin, their submissions and an inbox | Plugin |
| [Programs](6.plugins/7.programs.md) | The client's own programs beside the instance, approved by an admin, each with a token of its own | Core |

## AI

| Feature | What | Layer |
| --- | --- | --- |
| [AI assistants (MCP)](7.ai/1.assistants.md) | AI clients editing drafts, and reviewing what they changed | Core |
| [Connecting an AI assistant](7.ai/2.connecting.md) | Setting up an AI user, a token and the MCP client | Core |

