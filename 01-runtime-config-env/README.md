# 01 · `runtimeConfig` default read from a non-`NUXT_` env var is frozen at build time

## What bit us
A secret was wired as `runtimeConfig: { apiSecret: process.env.API_SECRET ?? '' }` in `nuxt.config.ts`.
CI built the app without the secret; production set `API_SECRET` on the server. At runtime the value was
still `''`: `nuxt.config.ts` is evaluated during the build, so the default was baked into the bundle.
Nothing failed loudly. The feature that needed the secret just did not work.

## Reproduction
- `nuxt.config.ts`: `badSecret` reads `process.env.API_SECRET`; `goodSecret` has a literal default.
- `repro.mjs` builds **without** any env var (like CI), then starts the server **with**
  `API_SECRET=s3cr3t` and `NUXT_GOOD_SECRET=s3cr3t` (like production) and reads both values back.

Expected output:
```
badSecret (process.env.API_SECRET in nuxt.config): ""
goodSecret (literal default + NUXT_ override)    : "s3cr3t"
PITFALL REPRODUCED: ...
```

## The convention that closed it
- `runtimeConfig` defaults are literals (`''`, `0`, `false`). Never `process.env.X` inside `nuxt.config.ts`.
- Runtime values come only from `NUXT_<KEY>` / `NUXT_PUBLIC_<KEY>` env vars, which Nuxt applies at startup.
- Read values with `useRuntimeConfig()`, never `process.env`, in app and server code.
