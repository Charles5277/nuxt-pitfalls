<script setup lang="ts">
// useFetch on the client (navigation) and a click-handler $fetch, both after the plugin ran.
const viaClick = ref('')
const viaUseFetch = ref('')
async function click() {
  const r = await $fetch<{ token: string | null }>('/api/echo')
  viaClick.value = String(r.token)
}
async function useFetchLater() {
  const { data } = await useFetch<{ token: string | null }>('/api/echo', { key: 'later', server: false })
  viaUseFetch.value = String(data.value?.token)
}
</script>

<template>
  <div>
    <button id="click" @click="click">$fetch in handler</button>
    <button id="later" @click="useFetchLater">useFetch</button>
    <p id="click-result">{{ viaClick }}</p>
    <p id="usefetch-result">{{ viaUseFetch }}</p>
  </div>
</template>
