// Edit these on GitHub to change the colour presets. The first one is the default.
// bg = page, fg = text, c1 / c2 / c3 = the three glows.
export type Colors = { bg: string; fg: string; c1: string; c2: string; c3: string }

export const PRESETS: Record<string, Colors> = {
  Aurora: { bg: "#090b14", fg: "#f4f4f8", c1: "#e0705f", c2: "#8a2a82", c3: "#08798c" },
  Dracula: { bg: "#282a36", fg: "#f8f8f2", c1: "#ff79c6", c2: "#bd93f9", c3: "#8be9fd" },
  Mocha: { bg: "#1e1e2e", fg: "#cdd6f4", c1: "#f5c2e7", c2: "#cba6f7", c3: "#89b4fa" },
  Latte: { bg: "#eff1f5", fg: "#3c3f58", c1: "#8839ef", c2: "#ea76cb", c3: "#04a5e5" },
  Cappuccino: { bg: "#f3e9dc", fg: "#3e2c23", c1: "#8b5a2b", c2: "#c98f65", c3: "#d9b99b" },
  Nord: { bg: "#2e3440", fg: "#eceff4", c1: "#88c0d0", c2: "#5e81ac", c3: "#b48ead" },
  Gruvbox: { bg: "#282828", fg: "#ebdbb2", c1: "#fabd2f", c2: "#d65d0e", c3: "#689d6a" },
}
