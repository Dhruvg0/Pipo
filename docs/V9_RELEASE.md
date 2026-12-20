# V9 release notes

- Lesson coach uses viewport positioning outside clipping containers, offset from the desktop rail and mobile dock. Rank-up banner is offset from the rail too.
- Both desktop and mobile profile controls lead to a protected profile page. Username changes update the existing protected `profiles.username` column, and local demo accounts persist changes in browser storage.
- Account password management sends the existing Supabase recovery link to the authenticated account email; demo accounts have no real password.
- No SQL changes or additional credentials are needed for V8 installations. Existing progress keys and exercise IDs stay intact.
- GitHub CI runs unit tests, full curriculum verification, lint/build, and a separate demo browser smoke test that captures the landing screenshot as an artifact. CI will run only once pushed by the maintainer.

## Manual production verification

On your own Supabase project, sign in, open the profile, update the username, refresh and log out/in; verify the profile row and existing learning progress. Send a reset link and confirm it takes you to the correct production URL, then choose a new password. Test on desktop and mobile. Do not share credentials, actual user records, or reset links.

The browser smoke test is deliberately restricted to demo mode and does not contact your live database. The actual landing hero screenshot was captured in a headless Chromium browser using reduced motion. The included script can regenerate it and run interactive checks automatically.


## Local validation

- Unit tests: 3 passed.
- Campaign: 21 worlds, 129 lessons, 173 unique campaign exercises, 125 Arena problems, 8 maze routes.
- Lesson verifier: 225 examples, 173 exercises, all passed.
- Arena verifier: 125 exercises, zero problems.
- Production build and lint: passed (Vite reports existing large-chunk warning).
- Browser: actual screenshot; protected route, profile navigation, username validation and persistence after reload, coach in-bounds at 1440/1024/768/390/320 pixels, dismissal, mobile profile without horizontal overflow, profile logout.
- Final sign-in-again step initially timed out waiting for full browser page load; the smoke test now uses client-side navigation and explicit readiness checks. Real Supabase username edits and password recovery still need a check against your own configured project.
