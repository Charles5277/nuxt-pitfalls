export default defineEventHandler((event) => { bump(String(getQuery(event).tag)); return { ok: true } })
