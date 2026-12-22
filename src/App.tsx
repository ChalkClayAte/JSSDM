import { useDeferredValue, useMemo, useState } from "react"
import { Card } from "@/components/ui/card"
import { CopyButton } from "@/components/ui/copy-button"
import { Input } from "@/components/ui/input"
import { ThemePicker } from "@/components/ui/theme-picker"
import data from "@/data/abbreviations.json"
import { index, search } from "@/lib/search"

const LIMIT = 100
const list = index(data)

const INFO = [
  ["Reference", "JSSDM 2022"],
  ["Entries", list.length.toLocaleString("en")],
  ["Search", "Short form or full term"],
  ["Project", "Personal, unofficial"],
]

export default function App() {
  const [query, setQuery] = useState("")
  const deferred = useDeferredValue(query)
  const results = useMemo(() => search(list, deferred), [deferred])

  return (
    <div className="relative isolate min-h-screen">
      <div className="aurora" />

      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <span className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <img src="./apple-touch-icon.png" alt="" className="size-8" />
          JSSDM
        </span>
        <ThemePicker />
      </header>

      <section className="px-4 pt-12 pb-8 text-center sm:pt-20">
        <p className="text-xs tracking-widest text-muted-foreground uppercase">Military abbreviation finder</p>
        <h1 className="title mt-4 pb-2 text-5xl leading-none font-semibold tracking-tighter sm:text-8xl">
          JSSDM
          <br />
          Abbreviations
        </h1>
      </section>

      <div className="sticky top-0 z-20 px-4 py-3">
        <Input
          type="search"
          aria-label="Search"
          placeholder="Type a short form or full term"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="mx-auto block h-14 max-w-xl rounded-full bg-background/80 px-6 shadow-2xl backdrop-blur-xl"
        />
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-y-5 border-y border-border bg-card px-4 py-6 sm:grid-cols-4">
        {INFO.map(([label, value]) => (
          <div key={label} className="px-2 text-center">
            <dt className="text-xs tracking-wider text-muted-foreground uppercase">{label}</dt>
            <dd className="mt-1 text-sm font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <main className="mx-auto max-w-3xl px-4 py-10">
        <p className="mb-3 text-sm text-muted-foreground" aria-live="polite">
          {results.length} found{results.length > LIMIT && `, showing ${LIMIT}`}
        </p>

        {results.length > 0 && (
          <Card className="rounded-2xl backdrop-blur">
            <ul className="divide-y divide-border">
              {results.slice(0, LIMIT).map((e, i) => (
                <li key={`${e.abbr}|${e.term}|${i}`} className="group grid grid-cols-[6rem_1fr_auto] gap-3 px-4 py-4 hover:bg-card sm:grid-cols-[9rem_1fr_auto] sm:px-6">
                  <span className="font-mono font-semibold break-words text-primary">{e.abbr}</span>
                  <span className="break-words">{e.term}</span>
                  <CopyButton text={e.abbr} />
                </li>
              ))}
            </ul>
          </Card>
        )}
      </main>

      <footer className="border-t border-border px-4 py-8 text-center text-sm text-muted-foreground">
        Unofficial personal project. Verify entries against the official JSSDM.
      </footer>
    </div>
  )
}
