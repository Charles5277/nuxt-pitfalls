<script setup lang="ts">
// BAD: bare $fetch at the top level of <script setup>. It is not SSR-aware, so it runs on the
// server AND again in the browser while hydrating.
const data = await $fetch('/api/hit', { query: { tag: 'bare-fetch' } })
</script>

<template><p>{{ data }}</p></template>
