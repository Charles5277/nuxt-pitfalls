<script setup lang="ts">
// BAD: named slots plus one stray child (a closed slideover) outside any <template #...>.
const open = ref(false)
</script>

<template>
  <UDashboardGroup>
    <UDashboardPanel id="mixed">
      <template #header><h1 id="header">Daily report</h1></template>
      <template #body><p id="body">Table goes here</p></template>
      <USlideover v-model:open="open" title="Details" />
    </UDashboardPanel>
  </UDashboardGroup>
</template>
