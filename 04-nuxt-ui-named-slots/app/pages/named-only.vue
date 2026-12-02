<script setup lang="ts">
// GOOD: every child lives in a named slot (the slideover moved into #body).
const open = ref(false)
</script>

<template>
  <UDashboardGroup>
    <UDashboardPanel id="named-only">
      <template #header><h1 id="header">Daily report</h1></template>
      <template #body>
        <p id="body">Table goes here</p>
        <USlideover v-model:open="open" title="Details" />
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
