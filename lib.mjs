import { spawn, execFileSync } from 'node:child_process'
import { chromium } from 'playwright-core'
import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
export const here = (meta) => dirname(fileURLToPath(meta.url))

/** nuxt build (production, SSR) inside `dir`. */
export function build(dir, env = {}) {
  const merged = { ...process.env, ...env }
  for (const k of Object.keys(env)) if (env[k] === undefined) delete merged[k] // undefined = make sure it is NOT set
  try {
    execFileSync('pnpm', ['exec', 'nuxt', 'build'], { cwd: dir, stdio: 'pipe', env: merged })
  } catch (e) {
    process.stderr.write(String(e.stdout ?? '') + String(e.stderr ?? ''))
    throw e
  }
}

/** Start the built Nitro server; resolves once it answers HTTP. */
export async function serve(dir, port, env = {}) {
  const child = spawn('node', ['.output/server/index.mjs'], {
    cwd: dir,
    env: { ...process.env, NITRO_PORT: String(port), NITRO_HOST: '127.0.0.1', ...env },
    stdio: 'ignore',
  })
  const base = `http://127.0.0.1:${port}`
  for (let i = 0; i < 100; i++) {
    try {
      await fetch(base + '/')
      return { base, stop: () => child.kill() }
    } catch {
      await sleep(100)
    }
  }
  child.kill()
  throw new Error('server did not start')
}

/** Headless Chromium. Set CHROME_PATH to use an existing Chrome/Chromium instead of Playwright's download. */
export function launch() {
  return chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] }) // --no-sandbox: lets it run as root in containers/CI
}

export function report(reproduced, text) {
  console.log(reproduced ? `PITFALL REPRODUCED: ${text}` : `NOT REPRODUCED: ${text}`)
  process.exitCode = reproduced ? 0 : 1
}
