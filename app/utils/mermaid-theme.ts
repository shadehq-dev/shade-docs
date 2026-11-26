/**
 * Mermaid's `base` theme in the docs' colours (app/shade-theme.css). Mermaid computes shades from real colours, so
 * `read` returns a CSS variable's current value (`getComputedStyle(document.documentElement)`), for the colour mode
 * the page shows now.
 */
export function mermaidThemeVariables(read: (name: string) => string, dark: boolean): Record<string, string | boolean> {
  const value = (name: string) => {
    const found = read(name).trim()
    if (!found) throw new Error(`The docs theme has no ${name}`)
    return found
  }
  const bg = value('--ui-bg')
  const panel = value('--ui-bg-elevated')
  const muted = value('--ui-bg-muted')
  const highlighted = value('--ui-text-highlighted')
  const border = value('--ui-border-accented')
  return {
    darkMode: dark,
    fontFamily: value('--font-sans'),
    fontSize: '14px',
    background: bg,
    mainBkg: panel,
    primaryColor: panel,
    primaryTextColor: highlighted,
    primaryBorderColor: border,
    secondaryColor: muted,
    tertiaryColor: muted,
    nodeBorder: border,
    clusterBkg: muted,
    clusterBorder: value('--ui-border'),
    titleColor: highlighted,
    textColor: value('--ui-text'),
    lineColor: value('--ui-text-muted'),
    edgeLabelBackground: bg,
    noteBkgColor: muted,
    noteBorderColor: border,
    noteTextColor: highlighted
  }
}
