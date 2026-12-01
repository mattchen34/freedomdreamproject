# Living Atlas

Freedom dream project: an interactive **spinning globe** of people’s backgrounds so underrepresented stories can be seen, held, and shared, not only the stories of people in power.

**Guiding question:** How can we preserve and honor the stories of underrepresented people when official history leaves them out?

## What you get

- Auto-rotating 3D globe (drag to spin, scroll to zoom)
- Story pins from Freedom Dream interviews
- **Add your story**: visitors can share a name or stay anonymous, write their history, and place a pin on the globe
- Detail panel with background, traditions, gaps in official history, and a takeaway

## Project slides

Open **/slides** in the app (or **Project slides** on the left of the globe). Slides render as images for phone and desktop; the PDF download is at `public/freedom-dream-slides.pdf`.

## Local development

```bash
npm install
npm run dev
```

Opens on port **3847**.

Community stories use Postgres when `DATABASE_URL` is set (Cursor Apps database or your own). Without it, the API falls back to in-memory PGlite and the browser also keeps pins in `localStorage`.

Signed-in visitors can edit or delete their own pins. The first signed-in person on the app becomes a moderator and gets **Manage pins** to delete any community pin.

## Add or edit curated stories

Edit `src/data/interviews.ts`.

| Field | Use |
| --- | --- |
| `name` / `place` | How the pin is labeled (`place` should be the country) |
| `lat` / `lng` | Pin location on the globe |
| `background`, `traditions`, `missingFromHistory`, `takeaway` | Mapped to your interview questions |

Visitor-submitted pins go through `/api/stories` and appear as teal community pins.

## Deploy on Vercel

This is a standard Next.js app.

**Community pins need a real Postgres database on Vercel.** Without `DATABASE_URL`, the server memory resets on every request, so pins would vanish after refresh. Add a Neon or Vercel Postgres store, then set:

- `DATABASE_URL`
- `DATABASE_URL_UNPOOLED` (same URL is fine for Neon)

The browser still keeps a backup of your own pins in `localStorage`, but a database is what makes them survive refresh for everyone.

### Option A: Import from GitHub (recommended)

1. Put this project on **GitHub** (in Cursor, use **Create repo** if you do not have a GitHub remote yet, or create an empty repo at github.com and push `main`).
2. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
3. **Import** the GitHub repo.
4. Leave the defaults:
   - Framework: **Next.js**
   - Build command: `npm run build`
   - Output: default
5. Click **Deploy**. You will get a `*.vercel.app` URL when it finishes.

Later pushes to `main` will auto-redeploy.

### Option B: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
vercel --prod
```
