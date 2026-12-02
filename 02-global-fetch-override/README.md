# 02 · Replacing `globalThis.$fetch` in a plugin does not change the `$fetch` your code calls

## What bit us
To add a header (a CSRF token) to every request, a client plugin replaced `globalThis.$fetch` with
`$fetch.create({ onRequest })`. It looked right and typechecked. Requests from components and `useFetch`
went out **without** the header, and the server rejected them.

## Reproduction
- `app/plugins/csrf.client.ts` replaces `globalThis.$fetch` and marks that it ran.
- `server/api/echo.get.ts` echoes the header back.
- `repro.mjs` builds, opens the page in headless Chromium, and calls the API three ways.

Expected output:
```
plugin executed in the browser                          : true
control: globalThis.$fetch(...) called explicitly       : from-global-override
header seen by the server, $fetch in a click handler: null
header seen by the server, useFetch on the client   : null
PITFALL REPRODUCED: ...
```
The override exists, but the auto-imported `$fetch` and `useFetch` do not use it.

## The convention that closed it
- Never reassign `globalThis.$fetch`.
- Create a named instance in a plugin (`const api = $fetch.create({ ... })`), `provide` it, and use that instance,
  or wrap it in a composable (`useAPI`) built on `useFetch(url, { $fetch: api })`.
- For a CSRF token, use a module that does this for you (for example `nuxt-csurf`), not a global patch.
