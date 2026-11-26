import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { describe, expect, it } from 'vitest'

// Diagrams are Mermaid blocks (app/components/MermaidFigure.vue) and folder trees are tables, so a page reads on a
// phone and to a screen reader.
const content = join(import.meta.dirname, '../../content')
const pages = (readdirSync(content, { recursive: true, encoding: 'utf8' }))
  .filter(file => file.endsWith('.md'))
  .map(file => ({ file: relative(content, join(content, file)).replaceAll('\\', '/'), text: readFileSync(join(content, file), 'utf8') }))

const blocks = (text: string, language: string) =>
  [...text.matchAll(new RegExp(`^\`\`\`${language}\\r?\\n([\\s\\S]*?)^\`\`\``, 'gm'))].map(match => match[1]!)

describe('diagrams', () => {
  it('give every Mermaid block a text alternative: accTitle and accDescr', () => {
    const missing = pages.flatMap(({ file, text }) => blocks(text, 'mermaid')
      .filter(code => !/^\s*accTitle: \S/m.test(code) || !/^\s*accDescr: \S/m.test(code))
      .map(() => file))
    expect(missing).toEqual([])
  })

  it('draw no box art in code blocks: lines and arrows go in Mermaid, folder trees in a table', () => {
    const drawn = pages.flatMap(({ file, text }) => blocks(text, '[a-z]*')
      .filter(code => /[┌┐└┘├┤┬┴┼│─►◄▲▼]/.test(code))
      .map(() => file))
    expect(drawn).toEqual([])
  })
})
