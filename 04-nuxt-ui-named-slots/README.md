# 04 · Nuxt UI: one stray child next to named slots blanks the whole panel

## What bit us
A page used `UDashboardPanel` with `#header` and `#body` slots. A closed `USlideover` was
left as a direct child, outside any `<template #...>`. In production the content area was completely
empty: no header, no body, no error, nothing in the console, typecheck and lint green, API calls 200.
It went unnoticed for a long time.

Cause: in `UDashboardPanel` the `header`/`body`/`footer` slots are the **fallback content of the default
slot**. Vue compiles any non-`<template>` child into the default slot, so the default slot exists and the whole
fallback, including every named slot, is skipped. A closed slideover renders nothing, so the panel is empty.

## Reproduction
- `app/pages/mixed.vue`: `#header` + `#body` + one stray `<USlideover>`.
- `app/pages/named-only.vue`: same, with the slideover moved inside `#body`.
- `repro.mjs` builds, opens both pages in headless Chromium, and checks which elements rendered.

Expected output:
```
elements rendered (1 = present, 0 = missing): {"/mixed":{"header":0,"body":0},"/named-only":{"header":1,"body":1}}
browser console errors: 0
PITFALL REPRODUCED: ...
```

## The convention that closed it
- For components whose named slots sit inside the default slot (`UDashboardPanel` and similar), children are
  **either** all in named `<template #...>` blocks **or** all in the default slot. Never mixed.
- Overlays (`USlideover`, `UModal`) go inside `#body` (or a named slot), never as a loose child.
- Neither Vue nor lint warns about this mix, so we added our own template check for it (not included here).
