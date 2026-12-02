// The "obvious" way to add a header to every request: replace the global.
export default defineNuxtPlugin(() => {
  const original = globalThis.$fetch
  ;(window as any).__pluginRan = true
  globalThis.$fetch = original.create({
    onRequest({ options }) {
      options.headers = new Headers(options.headers)
      options.headers.set('x-csrf-token', 'from-global-override')
    },
  })
})
