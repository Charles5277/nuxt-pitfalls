export default defineEventHandler((event) => ({ token: getRequestHeader(event, 'x-csrf-token') ?? null }))
