# Pokédex Team Builder

A React + Vite app using Material UI and PokéAPI. Browse and search every Pokémon,
open a detailed profile, and build a team of up to six with a retro-style summary.

## Run it

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).
`npm run build` makes a production build in `dist/`.

## What's where

| Path | What it does |
| --- | --- |
| `src/main.jsx` | Fonts, `ThemeProvider` + `CssBaseline`, `BrowserRouter`, `TeamProvider` |
| `src/theme.js` | `createTheme` with light and dark colour schemes |
| `src/App.jsx` | Routes: `/` (Pokédex), `/pokemon/:name` (profile), `/team` |
| `src/api/pokeapi.js` | All PokéAPI requests, with a cache so each URL is fetched once |
| `src/api/evolution.js` | Reads evolution chains and finds the next form |
| `src/context/TeamContext.jsx` | Shared team state (max 6), saved to localStorage, plus the Snackbar alerts |
| `src/data/types.js` | Type colours and the type effectiveness chart (strengths and weaknesses) |
| `src/hooks/` | `useAsync` (fetch into state) and `useLocalStorage` |
| `src/pages/` | `BrowsePage`, `DetailPage`, `TeamPage`, `NotFoundPage` |
| `src/components/` | Cards, type chips, stat bars, zoom dialog, evolution chain, retro party slots and summary |

## How the data loading works

- The Pokédex loads one list of every Pokémon's name and number (one request), so search covers all of them.
- Each card on the current page loads its own details for its types, so only the 24 visible Pokémon are fetched.
- The profile page loads the Pokémon, then its species and evolution chain.
- Every response is cached in memory, so going back to a page does not fetch again.

## Assumptions in this first version

- Team members start at **level 50** and can be changed from 1 to 100. HP and other "at level" numbers use the
  game formula with perfect IVs, no EVs and a neutral nature.
- HP bars are always full, since there are no battles.
- "Super effective against" is based on the team's own types, not on moves.
- Duplicates are allowed on the team, like in the games.
- Alternate forms (Mega, Alolan, Gigantamax...) are hidden until you turn on "Show alternate forms".

## Poké Balls (v0.2)

Every team member shows a Poké Ball in the top-left corner of its card. Click it to pick another ball.
All balls are drawn as SVG in `src/data/balls.jsx`.

- **Regular balls** (any Pokémon): Poké, Great, Ultra, Master, Premier, Luxury, Dusk, Net, Dive, Heal, Quick, Timer, Love, Moon, Friend, Safari.
- **Exclusive balls** (only that Pokémon's family): Charizard (Charmander line), Pikachu (Pichu line), Bulbasaur line, Squirtle line, Eevee, Gengar (Gastly line), Snorlax (+ Munchlax), Mew (+ Mewtwo).

A Pokémon with an exclusive ball starts in it; the others start in a regular ball based on their number.
To add a new exclusive ball, add an entry to `EXCLUSIVE_BALLS` with the Pokémon names in `only`.

## Retro look (v0.3)

The whole site uses the old handheld-game style from the Team page. It is set up in `src/theme.js`:
"Press Start 2P" for titles, names, buttons and labels, "VT323" for longer text, thick dark outlines with hard
shadows on cards, buttons, fields and dialogs, and a teal/blue background. Official artwork stays high resolution;
only the small in-game sprites on the Team page are pixelated. `src/components/PageHeader.jsx` is the game-style
title box at the top of each page.
