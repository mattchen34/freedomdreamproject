# Living Atlas

Freedom dream project: an interactive **spinning globe** of people’s backgrounds so underrepresented stories can be seen, held, and shared—not only the stories of people in power.

**Guiding question:** How can we preserve and honor the stories of underrepresented people when official history leaves them out?

## What you get

- Auto-rotating 3D globe (drag to spin, scroll to zoom)
- Story lights from Freedom Dream interview notes
- Detail panel with background, traditions, gaps in official history, and a takeaway

## Local development

```bash
npm install
npm run dev
```

Opens on port **3847**.

## Add or edit stories

Edit `src/data/interviews.ts`.

| Field | Use |
| --- | --- |
| `name` / `place` | How the pin is labeled |
| `lat` / `lng` | Pin location on the globe |
| `background`, `traditions`, `missingFromHistory`, `takeaway` | Mapped to your interview questions |

## Deploy

Already set up for Vercel / Cursor hosting as a Next.js app. No secrets required for this base.
