# Nuxt pitfalls: minimal reproductions

Small, runnable reproductions of Nuxt / Nuxt UI pitfalls we hit in real projects. Each one shipped to
production or close to it, and each was closed by adding a written convention that our coding agents follow.

## Why this repo exists
These pitfalls came from AI-assisted development. After we turned each one into a convention, we re-tested
the latest frontier models with our current setup and found they mostly avoid these mistakes now.
We are not sure smaller or cheaper models do. The repo is here so anyone can check: give a model the task
behind a pitfall, see whether it writes the bad or the good version, and run the reproduction to confirm.

## The pitfalls
| # | Pitfall | Symptom |
|---|---|---|
| [01](01-runtime-config-env) | `runtimeConfig` default read from a non-`NUXT_` env var | Runtime env var ignored; value frozen at build time |
| [02](02-global-fetch-override) | Replacing `globalThis.$fetch` in a plugin | Header never sent by `$fetch` / `useFetch` |
| [03](03-toplevel-fetch) | Bare `await $fetch()` at the top of `<script setup>` | API called twice per page load (SSR + hydration) |
| [04](04-nuxt-ui-named-slots) | Stray child next to Nuxt UI named slots | Whole panel renders empty, no warning |

Each folder has a `README.md` (what happened, the reproduction, the convention that fixed it) and a `repro.mjs`
that exits `0` when the pitfall reproduces.

## Run
Requirements: Node.js 22+, pnpm 12+ (see `packageManager`), and a Chrome/Chromium binary for the browser-based repros (02–04).

```sh
pnpm install
cd 01-runtime-config-env && pnpm repro
# browser repros: point CHROME_PATH at an existing Chrome/Chromium
CHROME_PATH=/usr/bin/google-chrome pnpm --dir 04-nuxt-ui-named-slots repro
```
Or install Playwright's Chromium (`pnpm dlx playwright install chromium`) and omit `CHROME_PATH`.

Verified with Nuxt 4.7.1, Vue 3.5.46, Nuxt UI 4.13.1, Node.js 24.

## Checked but no longer reproducible
These were real problems for us earlier, but did not reproduce on the versions above, so they are not included:
- `defineProps<Props>()` silently dropping props when an interface member uses an external generic type.
- `useAsyncData` with a key that changes on every page switch blanking the table while loading.
- `useAsyncData` with `dedupe: 'defer'` returning the result for a stale input.
