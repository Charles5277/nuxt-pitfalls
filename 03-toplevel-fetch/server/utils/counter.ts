const hits: Record<string, number> = ((globalThis as any).__hits ??= {})
export const bump = (tag: string) => (hits[tag] = (hits[tag] ?? 0) + 1)
export const allHits = () => ({ ...hits })
