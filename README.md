# Pipo · Jelly Adventure

**A gamified Python and DSA learning playground.** Solve genuine coding challenges, level up, unlock Circuit City worlds, and prepare for technical interviews with Pipo.

![Pipo landing page — Graph playground](docs/screenshots/landing.png)

Screenshot captured from the running app at 1440 × 900 in reduced-motion mode.

[Features](#3d--game-features) · [Getting started](#getting-started) · [Supabase setup](docs/SUPABASE_SETUP.md) · [Contributing](CONTRIBUTING.md)

## What's new in V9

- A dedicated profile page with username editing, account email, rank, XP, learning stats, trophy count, and password reset links.
- The lesson coach stays within the content viewport, above the navigation on mobile; rank-up banners avoid the desktop rail.
- Repository contribution, community and security guidelines, issue and pull request templates, and automated CI.
- Compatible with V8's existing Supabase schema and learner progress. No migration required.

## Tech stack

React 19 · Vite · Tailwind CSS 4 · Framer Motion · React Router · three.js / React Three Fiber · Pyodide · Supabase Auth and PostgreSQL.

## Visitor and player experience

Visitors see the public jelly landing page. Signed-in players go to the personalized dashboard, with progress, resume lesson, worlds, trophies, Jelly Trail and Arena. The account flow waits for session restoration before choosing a page, and explicitly requested protected lesson links resume after authentication. Log out returns to the public landing page. Email-confirmation and password-reset URLs remain unchanged.

## Getting started

```bash
npm ci
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run lint
```

Requires Node 20.19+ or 22.12+.

## 3D & game features

- **Hero:** an original glossy 3D jelly companion (three.js via react-three-fiber) with animated array, tree and graph formations, cursor tracking and bounce interaction.
- **Code Quest:** a playable mini-game. Learners type Python-style commands (`move()`, `turn_right()`, `for i in range(3):`) to guide Pipo across a playable 3D candy-tile board (with a 2D accessible fallback). The engine lives in `src/lib/pipoInterpreter.js` (it never runs arbitrary code); levels are in `src/data/levels.js`.
- **World map:** 21 worlds divided into four navigable districts of clickable circuit stations. Module data and display names are set in `src/data/curriculum.js`.
- The 3D code is lazy-loaded, pauses off-screen, respects reduced-motion, and falls back to 2D if WebGL is unavailable.

## Expanded campaign

- **21 worlds / 129 lessons / 173 exercises**, including the original five worlds, a completed OOP world and the DSA campaign.
- DSA covers complexity, recursion, arrays, hashing, strings, two pointers, sliding windows, sorting, binary search, stacks, queues, linked lists, trees/BST, heaps, intervals, greedy, backtracking, BFS/DFS, topological sort, weighted graphs, DSU, dynamic programming, tries, KMP, bit manipulation, mathematics, matrices, Fenwick and segment trees.
- The free **Battle Arena** (`/arena`) includes 125 practice problems (62 new in V6) with runnable Python, company/difficulty/pattern/search filters, daily challenges, and local best times. Practice is separate from campaign XP. Community company tags are listed for 29 problems and link to their evidence; these are not employer-verified or guaranteed questions.
- The free **Pattern notebook** (`/patterns`) contains 34 DSA patterns and 6 Python foundation notes: clues, reasoning steps, invariants, complexity, traps, worked Python examples, bookmarks, personal notes and direct links to practice. Notes and Arena records are browser-local, not synchronized by Supabase.
- Eight playable Code Quest maze levels, algorithm step simulations, boss shields based on test results, new ranks and biome animations.
- Original Python completion IDs are unchanged; existing account progress remains compatible.
- The checks grade returned results, not the algorithm's complexity, and some exercises use adapted signatures/data representations rather than exact external problem APIs.

### Validation

```bash
npm test
npm run verify:campaign
npm run verify:arena
npm run verify:lessons
npm run lint
npm run build
```

See [interview sources](docs/INTERVIEW_SOURCES.md) for attribution.

## Accounts, database and security

**Full step-by-step guide: [`docs/SUPABASE_SETUP.md`](docs/SUPABASE_SETUP.md)**

**Setup (about 10 minutes)**
1. Create a free project at supabase.com.
2. SQL Editor → paste `supabase/schema.sql` → Run. This creates the tables and the access rules (Row Level Security).
3. Authentication → Providers → Email: keep **Confirm email** ON. Authentication → URL Configuration: set Site URL to your site and add `https://YOUR-SITE/reset-password` and `https://YOUR-SITE/login` as redirect URLs.
4. Set the minimum password length to 10. Do **not** enable CAPTCHA in Supabase yet: the app does not send CAPTCHA tokens, so sign-up and login would fail.
5. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (the public key only) and `VITE_SITE_URL`. Run `npm run build` and deploy `dist/`.

**What protects learners**
- Row Level Security: a learner can only read or add their own rows. XP, streaks and finished lessons are *derived* from completion rows, so there is no value to edit. Timestamps come from the server.
- Without Supabase keys, a production build disables sign-in (demo accounts only exist in development or with `VITE_ALLOW_DEMO_AUTH=true`).
- The app refuses to start if a secret `service_role` key is pasted into the browser config.
- Generic error messages (no account-enumeration), safe redirects, password reset through Supabase PKCE links.
- Security headers and a strict Content-Security-Policy are in `public/_headers` (Netlify, Cloudflare Pages) and `vercel.json` (Vercel). If you use a custom Supabase domain, add it to `connect-src`.
- Honest limits: answers are checked in the browser, so a determined learner can fake completions of their own account. That is fine for learning, but do not use this for certificates. Supabase stores sessions in localStorage, so the CSP matters. Never add `dangerouslySetInnerHTML` or untrusted third-party scripts.

## 3D

The hero and game use three.js (react-three-fiber) with sculpted jelly characters, PBR materials and bloom. The world atlas is an accessible CSS circuit board. Phones and weak devices automatically get a lighter version (no bloom, fewer particles); force a tier with `?quality=low` or `?quality=high`. Reduced-motion users get a still scene, and devices without WebGL get a 2D fallback.

## Visual assets

See `docs/HIGGSFIELD_ASSETS.md` for ready-to-use prompts and sizes for share images, hero video, mascot art and world key art.

## Learning content (all 21 worlds have playable lessons)

- **World 1 (8 lessons, 16 exercises)** in `src/data/lessons/world1.js` **World 2 (9 lessons, 18 exercises)** in `world2.js`, **World 3 (8 lessons, 17 exercises)** in `world3.js`, **World 4 (9 lessons, 18 exercises)** in `world4.js`, and **World 5 (8 lessons, 17 exercises)** in `world5.js`. Files run in a private scratch folder in the browser: use `sampleFiles` (available to Run and every check) and per-check `files` in lesson data. Shared check builders are in `helpers.js`. A world unlocks when the previous one is finished. Python runs **in the browser** (Pyodide) inside a web worker, and answers are checked automatically (output, variables, source patterns).
- `npm run verify:lessons` runs every example and every exercise solution in real Python and fails if anything is wrong. Run it after editing lessons.
- Exercise checks can also set variables before running (`set: { score: '30' }`) so one program is tested with many values. Add a new world by creating `src/data/lessons/worldN.js`, registering it in `src/data/lessons/index.js`, and setting `available: true` for it in `src/data/curriculum.js`.
- Progress is saved to your Supabase database (or localStorage in demo mode) by `src/lib/progressStore.js`.
- The Python runtime files are copied from `node_modules/pyodide` into `public/pyodide` automatically before `dev` and `build` (about 13 MB, downloaded once and cached by the browser).

## Project structure

```
src/
  components/
    layout/   Navbar, Footer, Layout, ScrollManager, ProtectedRoute
    home/     Hero, Stats, CodeQuest, IsoBoard, WorldMap, HowItWorks, Features, Faq, CallToAction
    three/    HeroScene, WorldScene, PipoMesh, decor (3D islands), SceneFrame, Safe3D
    auth/     AuthCard, TextField, PasswordField, FormAlert
    learn/    CodeEditor, CodeBlock, ExercisePanel, RichText
    ui/       Button, Logo, Reveal, SectionHeading
  pages/      Home, Login, Signup, Dashboard, World, Lesson, Arena, Patterns, NotFound
  context/    Auth*, Progress* (XP, streaks, completion)
  data/       curriculum.js, faq.js  <- edit your content here
  lib/        validation.js, pyClient/pyWorker/pyChecks (Python runner), progress.js
```

## Things to customise

- **Curriculum & stats:** edit `src/data/curriculum.js`. The stats strip, curriculum cards and
  dashboard all derive their numbers from it. Lesson and exercise counts are derived from the actual content.
- **FAQ copy:** `src/data/faq.js`.
- **Brand colours / fonts:** `@theme` block in `src/index.css`.
- **Game levels:** `src/data/levels.js`.

## Before going live

- Configure Supabase using the setup above; demo mode is for local development.
- Add a real favicon/OG image, Privacy Policy and Terms pages if you collect user data.
- SPA fallbacks are included for Netlify (`public/_redirects`) and Vercel (`vercel.json`).


## Community

- [Contribution guidelines](CONTRIBUTING.md)
- [Community code of conduct](CODE_OF_CONDUCT.md)
- [Security policy and responsible disclosure](SECURITY.md)
- [Report a bug or request a feature](https://github.com/Dhruvg0/Pipo/issues)

The repository does not include a license in this package. The maintainer should choose a license before offering redistribution rights.


## Browser smoke test

The smoke test needs a local **demo-mode** development server (no Supabase credentials). Use a separate clean checkout or temporarily move your local `.env` out of the working directory; do not overwrite or commit it.

In the first terminal, run `npm run dev`. In the second terminal:

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
npm run test:browser
```

The script captures the actual landing hero at 1440×900 in reduced-motion mode, saves it to `docs/screenshots/landing.png`, and inserts the screenshot in this README if missing. It verifies guest protection, demo signup, profile navigation, username validation and persistence, lesson coach geometry across five viewport widths, dismiss, mobile profile, and logout/login. It does not use real accounts or deploy anything.
