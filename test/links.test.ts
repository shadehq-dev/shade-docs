import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterAll, describe, expect, it } from 'vitest'
import { brokenLinks, linkTargets, sitePath } from '../links'

const scratch = mkdtempSync(join(tmpdir(), 'docs-links-'))
afterAll(() => rmSync(scratch, { recursive: true, force: true }))

/** A docs checkout holding `files` (path → text). */
function docs(files: Record<string, string>): string {
  const root = mkdtempSync(join(scratch, 'docs-'))
  for (const [file, text] of Object.entries(files)) {
    mkdirSync(join(root, dirname(file)), { recursive: true })
    writeFileSync(join(root, file), text)
  }
  return root
}

describe('the links in the docs (pnpm links)', () => {
  it('leads to a page or a file in every link of content/ and the README', () => {
    expect(brokenLinks()).toEqual([])
  })

  it('finds a relative link, a link to this repository on GitHub and a site path that lead nowhere', () => {
    const own = 'https://github.com/shadehq-dev/shade-docs/blob/main/content'
    const root = docs({
      'README.md': `[Guide](content/3.guide/index.md), [Gone](content/3.guide/gone.md), [Known issues](${own}/4.project/2.known-issues.md)\n`,
      'content/3.guide/index.md': '# Guide\n[Versions](1.content/3.versions.md#history) [Old](../2.guide/1.media.md)\n',
      'content/3.guide/1.content/3.versions.md': '# Versions\n[Guide](/guide) [Versions](/guide/content/versions) [Pages](/guide/pages) ![Shot](/screenshots/pages.png) [API](/openapi.json)\n',
      'public/openapi.json': '{}'
    })
    expect(brokenLinks(root)).toEqual([
      'content/3.guide/1.content/3.versions.md:2: /guide/pages',
      'content/3.guide/1.content/3.versions.md:2: /screenshots/pages.png',
      'content/3.guide/index.md:2: ../2.guide/1.media.md',
      'README.md:1: content/3.guide/gone.md',
      `README.md:1: ${own}/4.project/2.known-issues.md`
    ])
  })

  it('takes a page\'s site path as the site does: no number prefixes, a folder\'s index is the folder', () => {
    expect(sitePath('index.md')).toBe('/')
    expect(sitePath('3.guide/index.md')).toBe('/guide')
    expect(sitePath('3.guide/1.content/3.versions.md')).toBe('/guide/content/versions')
  })

  it('reads no link in code', () => {
    expect(linkTargets('`[a](a.md)`\n```\n[b](b.md)\n```\n[c](c.md)')).toEqual([{ target: 'c.md', line: 5 }])
  })
})
