import { useState } from "react"
import { PRESETS, type Colors } from "@/themes"

const KEY = "jssdm-colors"
const DEFAULT = Object.values(PRESETS)[0]
const FIELDS: [keyof Colors, string][] = [["bg", "Background"], ["fg", "Text"], ["c1", "Glow 1"], ["c2", "Glow 2"], ["c3", "Glow 3"]]

function saved(): Colors {
  try {
    return { ...DEFAULT, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }
  } catch {
    return DEFAULT
  }
}

function apply(colors: Colors) {
  for (const [name] of FIELDS) document.documentElement.style.setProperty(`--${name}`, colors[name])
}

// Apply before the first paint so the page does not flash.
apply(saved())

export function ThemePicker() {
  const [colors, setColors] = useState(saved)
  const [open, setOpen] = useState(false)

  function change(next: Colors) {
    setColors(next)
    apply(next)
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { /* not saved */ }
  }

  return (
    <div className="relative">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background">
        {open ? "Close" : "Colours"}
      </button>
      {open && (
        <div className="absolute right-0 z-30 mt-2 w-64 rounded-2xl border border-border bg-background p-4 shadow-2xl">
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(PRESETS).map(([name, preset]) => (
              <button key={name} type="button" onClick={() => change(preset)} className="flex items-center gap-2 rounded-lg border border-border p-2 text-xs hover:bg-muted">
                <span className="size-4 shrink-0 rounded-full" style={{ background: `linear-gradient(135deg, ${preset.c1}, ${preset.c2}, ${preset.c3})` }} />
                {name}
              </button>
            ))}
          </div>
          <div className="mt-3 space-y-2 border-t border-border pt-3">
            {FIELDS.map(([key, label]) => (
              <label key={key} className="flex items-center justify-between text-sm">
                {label}
                <input type="color" value={colors[key]} onChange={(e) => change({ ...colors, [key]: e.target.value })} className="h-7 w-12 cursor-pointer bg-transparent" />
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
