import { build, serve, launch, here, report, sleep } from '../lib.mjs'

const dir = here(import.meta)
build(dir)
const srv = await serve(dir, 3107)
const browser = await launch()
const seen = {}
const errors = []
for (const path of ['/mixed', '/named-only']) {
  const page = await browser.newPage()
  page.on('console', (m) => m.type() === 'error' && errors.push(path + ': ' + m.text()))
  await page.goto(srv.base + path, { waitUntil: 'networkidle' })
  await sleep(300)
  seen[path] = { header: await page.locator('#header').count(), body: await page.locator('#body').count() }
  await page.close()
}
await browser.close()
srv.stop()
console.log('elements rendered (1 = present, 0 = missing):', JSON.stringify(seen))
console.log('browser console errors:', errors.length)
report(seen['/mixed'].header === 0 && seen['/mixed'].body === 0 && seen['/named-only'].header === 1 && seen['/named-only'].body === 1,
  'one stray child next to named slots becomes the default slot; the header/body slots are only its fallback, so the whole panel renders empty with no warning.')
