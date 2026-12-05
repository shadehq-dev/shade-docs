<!-- Docus's header under a slim pre-release banner on every page. The banner scrolls away; the header stays sticky. -->
<script setup lang="ts">
import DocusAppHeader from 'docus/app/components/app/AppHeader.vue'
</script>

<template>
  <p class="bg-elevated border-b border-default px-4 py-1.5 text-center text-sm text-toned">
    SHADE is young: <NuxtLink to="/project/changelog" class="underline">0.1.0-next.2</NuxtLink> is a pre-release, and 0.1.0 isn't out yet.
  </p>
  <DocusAppHeader />
</template>
