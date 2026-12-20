# Contributing to Pipo

Thanks for helping make Python and data structures easier to learn. Contributions to lessons, practice problems, accessibility, bug fixes, and documentation are welcome.

## Start locally

1. Fork the repository and clone your fork.
2. Use Node.js 22.12+ (Node 22 LTS is recommended).
3. Run `npm ci` and `npm run dev`.
4. Open http://localhost:5173. Without Supabase configuration, the development server uses browser-local demo accounts. For real auth, follow [Supabase setup](docs/SUPABASE_SETUP.md) using your own test project.
5. Create a feature branch, e.g. `git switch -c fix/coach-position`.

Never commit `.env`, database passwords, service-role keys, real user data, or generated runtime/build output.

## What to check

Run:

```sh
npm run lint
npm run test
npm run verify:campaign
npm run verify:lessons
npm run verify:arena
npm run build
```

Include a short explanation, tests, and screenshots for visual changes. Verify layouts at mobile and desktop widths, keyboard navigation, and reduced-motion behavior.

## Adding learning content

- Campaign lessons live in `src/data/lessons/`; use stable existing world, lesson and exercise IDs to preserve learners' progress.
- Arena problems live in `src/data/arenaExtra.js` and campaign-derived sources. Use original explanations and tests; link sources and do not copy copyrighted problem statements or solutions.
- Add notes/patterns in `src/data/patterns.js`. Keep complexity claims correct, include edge cases, and avoid claiming company tags are employer verified.
- Include correct solutions and starter code that does not already pass. Run curriculum verification.

## Pull requests

Open an issue first for substantial changes. Keep changes focused, explain tradeoffs and list validation results. Reference the related issue, and do not include account information or secrets in logs/screenshots.

Read the [Code of Conduct](CODE_OF_CONDUCT.md). Report security concerns privately as described in [SECURITY.md](SECURITY.md). Contributors must have rights to submit the content they provide. No license has been chosen in this package; check repository licensing before redistributing code or assets.
