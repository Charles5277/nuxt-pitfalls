export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  telemetry: false,
  runtimeConfig: {
    // BAD: the default is read from a non-NUXT_ env var while the build runs.
    // The value is baked into the bundle; setting API_SECRET at runtime changes nothing.
    badSecret: process.env.API_SECRET ?? '',
    // GOOD: a literal default; override at runtime with NUXT_GOOD_SECRET.
    goodSecret: '',
  },
})
