import { build, serve, launch, here, report, sleep } from '../lib.mjs'

const dir = here(import.meta)
build(dir)
const srv = await serve(dir, 3105)
const browser = await launch()
for (const path of ['/bad', '/good']) {
  const page = await browser.newPage()
  await page.goto(srv.base + path, { waitUntil: 'networkidle' })
  await sleep(300)
  await page.close()
}
await browser.close()
const stats = await (await fetch(srv.base + '/api/stats')).json()
srv.stop()
console.log('API hits after ONE page load each:', JSON.stringify(stats))
report(stats['bare-fetch'] === 2 && stats['use-fetch'] === 1, 'bare top-level $fetch hit the API twice (SSR + hydration); useFetch hit it once.')
