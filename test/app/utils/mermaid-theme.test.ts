import { describe, expect, it } from 'vitest'
import { mermaidThemeVariables } from '../../../app/utils/mermaid-theme'

const light: Record<string, string> = {
  '--ui-bg': '#ffffff',
  '--ui-bg-elevated': '#f5f5f5',
  '--ui-bg-muted': '#fafafa',
  '--ui-border': '#e5e5e5',
  '--ui-border-accented': '#737373',
  '--ui-text': '#404040',
  '--ui-text-highlighted': '#171717',
  '--ui-text-muted': '#666666',
  '--font-sans': '"Geist", ui-sans-serif'
}

describe('mermaidThemeVariables', () => {
  it('draws with the docs theme\'s colours, as the browser reads them', () => {
    const theme = mermaidThemeVariables(name => ` ${light[name] ?? ''}`, false)
    expect(theme).toMatchObject({
      darkMode: false,
      background: '#ffffff',
      primaryColor: '#f5f5f5',
      primaryTextColor: '#171717',
      primaryBorderColor: '#737373',
      lineColor: '#666666',
      fontFamily: '"Geist", ui-sans-serif'
    })
  })

  it('fails when the theme lacks a colour, instead of drawing in Mermaid\'s own', () => {
    expect(() => mermaidThemeVariables(name => name === '--ui-bg' ? '' : light[name]!, true))
      .toThrow('The docs theme has no --ui-bg')
  })
})
