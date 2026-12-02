# 03 · Bare `await $fetch()` at the top of `<script setup>` calls the API twice

## What bit us
A page loaded its data with `const data = await $fetch('/api/...')` at the top level of `<script setup>`.
It rendered correctly. The API was called once during SSR and again in the browser during hydration:
double load on every page view, and double side effects for any endpoint that was not purely read-only.

## Reproduction
- `app/pages/bad.vue`: bare top-level `$fetch`.
- `app/pages/good.vue`: `useFetch` for the same endpoint.
- `server/api/hit.get.ts` counts calls per page; `repro.mjs` loads each page once in headless Chromium.

Expected output:
```
API hits after ONE page load each: {"bare-fetch":2,"use-fetch":1}
PITFALL REPRODUCED: ...
```

## The convention that closed it
- Data needed for the first render goes through `useFetch` / `useAsyncData`, which send the SSR result to
  the client in the payload so hydration does not fetch again.
- Bare `$fetch` only inside event handlers and other user-triggered code.
