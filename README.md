# My personal website

Source code for [kharitonovegor.com](https://www.kharitonovegor.com/).

Built with Vite, React, TypeScript, Tailwind CSS and React Router. Hosted on Vercel.

## Editing content

Everything shown on the site lives in `src/data/`:

- `profile.ts`: name, bio, links, and `availability` (set it to show an "open to..." line next to the clock)
- `Experience.ts`, `Leadership.ts`: roles for the git log and the terminal
- `brands.ts`: the linked organizations in the intro bullets
- `projects.ts`, `techx.ts`

## Environment

Copy `.env.example` to `.env`. PostHog keys are required. The Supabase keys are optional: without them live cursors stay hidden.

## Live cursors

Create a Supabase project, then set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` locally and in Vercel. Cursors use Realtime broadcast and presence, so they need no tables.
