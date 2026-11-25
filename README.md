# Interview Atlas

Interactive world map for a class project: plot people you interviewed and share short backgrounds tied to place.

## What you get

- Pan and zoom world map (Equal Earth projection)
- Sample interview pins you can click for a short story panel
- Data file ready for your real interview notes

## Local development

```bash
npm install
npm run dev
```

Open the printed local URL (default port **3847**).

## Add your interviews

Edit `src/data/interviews.ts`. Each entry needs:

| Field | Meaning |
| --- | --- |
| `id` | Unique string |
| `name` | Person’s name (or alias) |
| `place` / `country` | Where their story is anchored |
| `coordinates` | `[longitude, latitude]` |
| `summary` | Short background from the interview |
| `themes` | Tags shown in the detail panel |

## Deploy on Vercel

1. Push this repo to GitHub (use **Create repo** in Cursor if you have not yet).
2. Import the repo in [Vercel](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected). Build command `npm run build`, output left default.
4. Deploy. No env vars required for this base map.

## Stack

- Next.js (App Router) + TypeScript + Tailwind
- `react-simple-maps` for the SVG world map
- TopoJSON countries file in `public/countries-110m.json`
