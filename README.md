<div align="center">

<img src="./public/apple-touch-icon.png" alt="JSSDM Abbreviations icon" width="96" height="96" />

# JSSDM Abbreviations

**A fast, clean way to look up military abbreviations, on desktop or phone.**

[![Live site](https://img.shields.io/badge/Live_site-Open-3d5a27?style=for-the-badge)](https://chalkclayate.github.io/JSSDM/)

![React](https://img.shields.io/badge/React-19-20232a?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0f172a?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white)

</div>

---

## About

This is a **personal project** for looking up military abbreviations, based on the reference book **JSSDM 2022**.

It follows [iamsalmanr's Abbreviation Search](https://iamsalmanr.github.io/abbr/) as its reference, and gives it a more modern and easier touch.

> [!IMPORTANT]
> This is an **unofficial** project. It is not affiliated with or endorsed by the Bangladesh Armed Forces. Entries may contain errors, so always verify against the official JSSDM.

## Features

| | |
|---|---|
| 🔍 **Two-way search** | Type a short form or a full term in the same box |
| ⚡ **Instant results** | Exact matches appear first |
| 📋 **One-tap copy** | Copy any short form from its row |
| 📱 **Works on phones** | Responsive layout with touch-friendly copying |
| 🌗 **Light and dark** | Follows your device's theme |

## How to use

1. Open the [live site](https://chalkclayate.github.io/JSSDM/).
2. Type an abbreviation or a word in the search box.
3. Use the copy button to copy the short form.

## Run locally

Requires Node.js 22 or later.

```bash
git clone https://github.com/ChalkClayAte/JSSDM.git
cd JSSDM
npm install
npm run dev
```

## Add or remove abbreviations

Edit [`src/data/abbreviations.json`](./src/data/abbreviations.json), one entry per line:

```json
{ "abbr": "bde", "term": "brigade" },
```

Every entry needs a comma after it except the last. Each commit to `main` rebuilds and publishes the site automatically.

## Project structure

```text
src/
├── App.tsx              # Page layout
├── index.css            # Colours and theme
├── data/                # Abbreviation list
├── lib/                 # Search logic
└── components/ui/       # shadcn-style components
```

## Credits

- Reference book: **JSSDM 2022**
- Reference website: [iamsalmanr/abbr](https://iamsalmanr.github.io/abbr/)
