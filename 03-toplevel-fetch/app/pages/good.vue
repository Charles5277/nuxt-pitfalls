<script setup lang="ts">
// GOOD: useFetch serialises the server result into the payload; hydration reuses it.
const { data } = await useFetch('/api/hit', { query: { tag: 'use-fetch' } })
</script>

<template><p>{{ data }}</p></template>
