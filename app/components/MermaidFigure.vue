<script setup lang="ts">
/**
 * A Mermaid diagram (`code`), drawn in the browser. The slot is the block's source, which the static page holds: it
 * shows until the diagram is drawn and stays when drawing fails. Mermaid is imported only here, when a diagram
 * mounts, so pages without one never load it. The diagram follows the colour mode (drawn again when the `dark` class
 * on <html> changes) and keeps its text readable: on a narrow screen it scrolls sideways inside the figure. Its text
 * alternative is the `accTitle` and `accDescr` the block gives (test/checks/diagrams.test.ts), which Mermaid puts in
 * the drawing's <title> and <desc>.
 */
import { mermaidThemeVariables } from '../utils/mermaid-theme'

const props = defineProps<{ code: string }>()

const id = `mermaid-${useId().replace(/[^a-z0-9]/gi, '')}`
const svg = ref('')
const figure = useTemplateRef<HTMLElement>('figure')
let drawn = 0
let observer: MutationObserver | undefined

async function draw() {
  const turn = ++drawn
  const root = document.documentElement
  const dark = root.classList.contains('dark')
  try {
    const { default: mermaid } = await import('mermaid')
    await document.fonts.ready
    const style = getComputedStyle(root)
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      suppressErrorRendering: true,
      theme: 'base',
      themeVariables: mermaidThemeVariables(name => style.getPropertyValue(name), dark),
      flowchart: { useMaxWidth: false },
      state: { useMaxWidth: false },
      sequence: { useMaxWidth: false }
    })
    const result = await mermaid.render(`${id}-${turn}`, props.code)
    if (turn !== drawn) return
    svg.value = result.svg
    await nextTick()
    // Narrower than the column, a diagram shrinks to 80% of its size (text of 11 px or more), then scrolls.
    const drawing = figure.value?.querySelector('svg')
    if (drawing) drawing.style.minWidth = `${Math.round(drawing.viewBox.baseVal.width * 0.8)}px`
  } catch (error) {
    // The source stays on the page; the reason goes to the console.
    console.error(`The diagram ${id} could not be drawn`, error)
    if (turn === drawn) svg.value = ''
  }
}

onMounted(() => {
  draw()
  let dark = document.documentElement.classList.contains('dark')
  observer = new MutationObserver(() => {
    const now = document.documentElement.classList.contains('dark')
    if (now !== dark) {
      dark = now
      draw()
    }
  })
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <figure v-if="svg" class="my-5">
    <!-- eslint-disable-next-line vue/no-v-html -- Mermaid's own output, sanitised by it (securityLevel strict). -->
    <div ref="figure" tabindex="0" class="mermaid-figure overflow-x-auto rounded-md border border-default bg-default p-4" v-html="svg" />
  </figure>
  <slot v-else />
</template>

<style scoped>
.mermaid-figure :deep(svg) {
  display: block;
  max-width: 100%;
  height: auto;
  margin-inline: auto;
}
</style>
