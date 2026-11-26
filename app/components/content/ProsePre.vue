<script setup lang="ts">
/**
 * Every code block of a page. A ```mermaid block becomes a diagram (MermaidFigure), drawn in the browser over the
 * source, which the static page holds and keeps when drawing fails; every other block is Nuxt UI's own.
 */
import UProsePre from '#ui/components/prose/Pre.vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ code?: string, language?: string }>()
</script>

<template>
  <MermaidFigure v-if="props.language === 'mermaid' && props.code" :code="props.code">
    <UProsePre v-bind="$attrs" :code="props.code" :language="props.language"><slot /></UProsePre>
  </MermaidFigure>
  <UProsePre v-else v-bind="$attrs" :code="props.code" :language="props.language"><slot /></UProsePre>
</template>
