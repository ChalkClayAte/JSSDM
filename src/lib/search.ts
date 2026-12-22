export type Entry = { abbr: string; term: string }

const norm = (s: string) => s.toLowerCase().replace(/[.\s]+/g, " ").trim()

// Lowercase and sort once, so each keystroke only filters.
export const index = (list: Entry[]) =>
  [...list]
    .sort((a, b) => a.abbr.localeCompare(b.abbr))
    .map((e) => ({ ...e, a: norm(e.abbr), t: norm(e.term) }))

// Exact matches first, then "starts with", then "contains".
export function search(list: ReturnType<typeof index>, query: string) {
  const q = norm(query)
  if (!q) return list
  const found: typeof list[] = [[], [], []]
  for (const e of list) {
    if (e.a === q || e.t === q) found[0].push(e)
    else if (e.a.startsWith(q) || e.t.startsWith(q)) found[1].push(e)
    else if (e.a.includes(q) || e.t.includes(q)) found[2].push(e)
  }
  return found.flat()
}

// Reads the {"Abbreviate": full term, "abbr": short form} objects in the source page.
export function parsePage(html: string): Entry[] {
  const str = (s: string) => (JSON.parse(`"${s}"`) as string).trim()
  const re = /\{\s*"Abbreviate"\s*:\s*"((?:[^"\\]|\\.)*)"\s*,\s*"abbr"\s*:\s*"((?:[^"\\]|\\.)*)"\s*,?\s*\}/g
  return [...html.matchAll(re)]
    .map((m) => ({ abbr: str(m[2]), term: str(m[1]) }))
    .filter((e) => e.abbr && e.term)
}
