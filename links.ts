import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, posix } from 'node:path'
import { pathToFileURL } from 'node:url'

/*
 * The links in the docs (`pnpm links`): every page in content/ and the README. A relative link, and a link to a file of
 * this repository on GitHub (`https://github.com/shadehq-dev/shade-docs/blob/<branch>/<path>`, or `tree/`), leads to a
 * file or folder that exists. A site path (`/guide/content/collections`, `/screenshots/pages.png`) leads to a page,
 * whose path drops the number prefixes and `index` as the site does (markdown.ts), or to a file in public/. Anchors are
 * not checked, nor links in code. links.test.ts runs it over the docs as they are.
 */

const OWN_LINK = /^https:\/\/github\.com\/shadehq-dev\/shade-docs\/(?:blob|tree)\/[^/]+\/([^?#]*)/

export interface Link { target: string, line: number }

/** The link targets of a Markdown text: inline links and images, and reference definitions; code is left out. */
export function linkTargets(text: string): Link[] {
  const found: Link[] = []
  let fence: string | null = null
  for (const [index, raw] of text.split('\n').entries()) {
    const marker = /^\s*(`{3,}|~{3,})/.exec(raw)
    if (fence) {
      if (marker && marker[1]![0] === fence[0] && marker[1]!.length >= fence.length) fence = null
      continue
    }
    if (marker) {
      fence = marker[1]!
      continue
    }
    const line = raw.replace(/(`+)[\s\S]*?\1/g, '')
    for (const match of line.matchAll(/\]\(\s*(?:<([^>]*)>|([^)\s]+))/g)) found.push({ target: (match[1] ?? match[2])!, line: index + 1 })
    const definition = /^\s{0,3}\[[^\]]+\]:\s*<?([^\s>]+)>?/.exec(line)
    if (definition) found.push({ target: definition[1]!, line: index + 1 })
  }
  return found
}

/** The site's path of a page in content/ (`3.guide/1.content/index.md` is `/guide/content`), as markdown.ts makes it. */
export function sitePath(page: string): string {
  const path = page.replace(/\.md$/, '').split('/').map(part => part.replace(/^\d+\./, '')).join('/')
  return `/${path === 'index' ? '' : path.replace(/(^|\/)index$/, '')}`
}

/** Every Markdown file under a folder, as paths from it. */
function pages(dir: string, from = ''): string[] {
  return readdirSync(join(dir, from), { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? pages(dir, posix.join(from, entry.name))
    : entry.name.endsWith('.md') ? [posix.join(from, entry.name)] : [])
}

/** The broken links of the docs at `root` (content/ and README.md), as `file:line: target`. */
export function brokenLinks(root = '.'): string[] {
  const files = [...pages(join(root, 'content')).sort().map(page => `content/${page}`), 'README.md']
  const sitePaths = new Set(pages(join(root, 'content')).map(sitePath))
  const broken: string[] = []
  for (const file of files) {
    for (const { target, line } of linkTargets(readFileSync(join(root, file), 'utf8'))) {
      const own = OWN_LINK.exec(target)
      if (!own && (target.startsWith('#') || target.startsWith('//') || /^[a-z][a-z0-9+.-]*:/i.test(target))) continue
      const bare = decodeURIComponent(own ? own[1]! : target.replace(/[?#].*$/, '')).replace(/(.)\/$/, '$1')
      if (!bare) continue
      const ok = own
        ? existsSync(join(root, bare))
        : bare.startsWith('/')
          ? sitePaths.has(bare) || existsSync(join(root, 'public', bare))
          : !posix.normalize(posix.join(posix.dirname(file), bare)).startsWith('..') && existsSync(join(root, posix.dirname(file), bare))
      if (!ok) broken.push(`${file}:${line}: ${target}`)
    }
  }
  return broken
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const broken = brokenLinks()
  for (const link of broken) console.error(`Broken link: ${link}`)
  if (broken.length) process.exitCode = 1
  else console.info('Every link in the docs leads to a page or a file.')
}
