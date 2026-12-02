import { build, serve, here, report } from '../lib.mjs'

const dir = here(import.meta)
build(dir, { API_SECRET: undefined, NUXT_GOOD_SECRET: undefined }) // API_SECRET / NUXT_GOOD_SECRET are NOT set at build time (like a CI build)
const srv = await serve(dir, 3102, { API_SECRET: 's3cr3t', NUXT_GOOD_SECRET: 's3cr3t' }) // set at runtime (like prod)
const cfg = await (await fetch(srv.base + '/api/config')).json()
srv.stop()
console.log('runtime env: API_SECRET=s3cr3t  NUXT_GOOD_SECRET=s3cr3t')
console.log('badSecret (process.env.API_SECRET in nuxt.config):', JSON.stringify(cfg.badSecret))
console.log('goodSecret (literal default + NUXT_ override)    :', JSON.stringify(cfg.goodSecret))
report(cfg.badSecret === '' && cfg.goodSecret === 's3cr3t', 'the non-NUXT_ env var was frozen at build time (empty); only the NUXT_-prefixed override reached runtime.')
