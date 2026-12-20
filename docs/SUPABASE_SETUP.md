# Connect Pipo to Supabase (step by step)

This guide takes you from nothing to a working site with real accounts and a real database.
Time needed: about 20 minutes. Cost: the free plan is enough to start.

> Supabase sometimes renames menu items. If a label below does not match exactly, look for the closest one.

---

## What you will end up with

| Part | What it does |
| --- | --- |
| **Supabase Auth** | Sign up, log in, log out, confirm email, reset password |
| **`profiles` table** | One row per learner with their username (created automatically at sign-up) |
| **`exercise_completions` table** | One row for each exercise a learner finished. XP, streaks and finished lessons are worked out from these rows |
| **Row Level Security** | Every learner can only see and add **their own** rows |

---

## Step 1: Create a Supabase project

1. Go to **supabase.com** and sign in (GitHub login is the quickest).
2. Click **New project**.
3. Fill in:
   - **Name:** `pipo`
   - **Database password:** click *Generate*, then **save it in a password manager**. You will rarely need it, but you cannot read it again later.
   - **Region:** the one closest to your learners.
4. Click **Create new project** and wait 1 to 2 minutes until it says the project is ready.

## Step 2: Create the tables and security rules

1. In the left menu open **SQL Editor** and click **New query**.
2. Open the file `supabase/schema.sql` from this project, copy **everything**, and paste it into the editor.
3. Click **Run**. You should see "Success. No rows returned".
4. Check it worked: open **Table Editor**. You should see `profiles` and `exercise_completions`, each with an **RLS enabled** badge.

The script is safe to run again if something goes wrong. It will not delete data.

## Step 3: Set up email and sign-in rules

Go to **Authentication** in the left menu.

1. **Sign In / Providers → Email**
   - Email provider: **Enabled**
   - **Confirm email: ON** (learners must click a link in their inbox before they can log in)
   - **Minimum password length: 10** (the app already asks for 10 or more)
2. **URL Configuration**
   - **Site URL:** your live address, for example `https://pipo.yourdomain.com`
   - **Redirect URLs:** add all of these (replace the domain with yours):
     - `https://pipo.yourdomain.com/login`
     - `https://pipo.yourdomain.com/reset-password`
     - `http://localhost:5173/login`
     - `http://localhost:5173/reset-password`

   If a redirect URL is missing, confirmation and reset links fail with "requested path is invalid".
3. **Do NOT turn on CAPTCHA yet.** Supabase's CAPTCHA protection requires the website to send a CAPTCHA token with every sign-up, login and password reset. Pipo does not send one yet, so turning it on makes those actions fail. Supabase's built-in rate limits protect you in the meantime. Ask for the CAPTCHA widget to be added first, then enable it.

## Step 4: Set up a real email sender (before launch)

Supabase's built-in email service is only for testing. It sends very few emails per hour, so real learners will hit limits.

1. Open **Authentication → Emails → SMTP Settings** (sometimes under Project Settings).
2. Turn on **Custom SMTP** and enter the details from an email service such as Resend, Postmark, Brevo or SendGrid.
3. Use a sender address on your own domain, for example `no-reply@yourdomain.com`.
4. Optional: edit **Email Templates** (confirm sign-up, reset password) so they say "Pipo".

## Step 5: Copy your project keys

1. Open **Project Settings → API** (or **API Keys**).
2. Copy two things:
   - **Project URL**, like `https://abcdefghijkl.supabase.co`
   - The **public** key. It is called **anon public** (a long text starting with `eyJ...`) or **publishable key** (starts with `sb_publishable_`).
3. **Never** copy the **service_role** key or the **secret** key (`sb_secret_...`) into this project. Those keys can read and change everybody's data. Pipo refuses to start if it detects one, but do not rely on that.

## Step 6: Add the keys to the project

In the project folder:

```bash
cp .env.example .env
```

Open `.env` and fill it in:

```bash
VITE_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
VITE_SUPABASE_ANON_KEY=PASTE_THE_PUBLIC_KEY_HERE
VITE_SITE_URL=http://localhost:5173
```

- `.env` is already in `.gitignore`, so it will not be committed. Check with `git status` that `.env` is not listed.
- Keys starting with `VITE_` end up inside the website code. That is fine for the public key, and it is exactly why the secret key must never go here.

## Step 7: Run it locally and test

```bash
npm install
npm run dev
```

Open http://localhost:5173 and go through this checklist:

1. **Sign up** with a real email you can open. You should see "Check your email".
2. Open the email and click the link. If the confirmation establishes a session, you land on the dashboard automatically; otherwise log in on the login page.
3. **Log in.** You should reach the dashboard and see your username.
4. In Supabase open **Authentication → Users**. Your user should be listed.
5. Open **Table Editor → profiles**. There is a row with your username.
6. Open lesson 1 and pass an exercise. In **Table Editor → exercise_completions** a row such as `1-1-a` appears.
7. Refresh the page. Your XP is still there.
8. Log out, then open `/dashboard`. You are sent to the login page.
9. Use **Forgot password**, click the emailed link, and set a new password.
10. Optional security check: sign up a second test account. It must **not** see the first account's progress.

If all ten work, your setup is correct.

## Step 8: Deploy

Pipo is a static site. Any of these work: **Netlify**, **Vercel**, **Cloudflare Pages**.

- **Build command:** `npm run build`
- **Publish / output directory:** `dist`
- **Environment variables** (in the host's dashboard, not in code):
  - `VITE_SUPABASE_URL`
  - `VITE_SUPABASE_ANON_KEY`
  - `VITE_SITE_URL` (your live address, no trailing slash)
- Do **not** set `VITE_ALLOW_DEMO_AUTH` in production.
- Security headers and the Content-Security-Policy are included for you: `public/_headers` (Netlify, Cloudflare Pages) and `vercel.json` (Vercel).
- These variables are baked in when the site is **built**. If you change one, trigger a new deploy.
- After deploying, update **Site URL** and **Redirect URLs** in Supabase (Step 3) to your final domain.

If you give Supabase a custom domain, add it to `connect-src` in both `public/_headers` and `vercel.json`.

## Step 9: Final checklist before real users

- [ ] Email confirmation is ON
- [ ] Custom SMTP is set up and a test email arrives (check the spam folder too)
- [ ] Site URL and Redirect URLs match the live domain
- [ ] Only the public key is in the environment variables
- [ ] Both tables show **RLS enabled**
- [ ] Open **Advisors → Security Advisor** in Supabase and fix anything it flags
- [ ] The sign-up, confirmation, login and reset flows work on the live site
- [ ] You tested on a real phone
- [ ] Privacy policy and terms pages exist (you are collecting email addresses)

---

## Troubleshooting

| What you see | Likely cause and fix |
| --- | --- |
| Yellow banner "Sign-in is switched off because this site has no Supabase keys" | The keys were missing when the site was built. Add the environment variables and redeploy. |
| Yellow banner "Demo mode" | `.env` is missing or the variable names are wrong. They must start with `VITE_`. Restart `npm run dev` after editing `.env`. |
| "We could not create your account" | Password too weak, sign-ups closed, or Supabase rate limit. Check **Logs → Auth logs** in Supabase. |
| Sign-up works but no email arrives | The built-in sender is limited. Set up Custom SMTP (Step 4). Check spam. |
| "Email rate limit exceeded" | Same as above: too many emails from the built-in sender. |
| Link in the email says "requested path is invalid" | The page is missing from **Redirect URLs** (Step 3). |
| "Please confirm your email first" at login | The learner has not clicked the confirmation link yet. |
| Opening the confirmation link on another device does not log you in | Normal. The email is still confirmed, so just log in. |
| "Database error saving new user" | `schema.sql` was not run completely. Run it again. |
| Progress is not saved, red warning on lesson page | Check the browser console. Usually the SQL was not fully run (missing grants), or the user's session expired. Run `schema.sql` again and log in again. |
| Everything is empty after a week of no use | Free projects pause after about 7 days without activity. Open the project in Supabase and click **Restore**. |

## Common tasks

- **Delete a test user:** Authentication → Users → ⋯ → Delete. Their profile and progress are removed automatically.
- **See what a learner finished:** Table Editor → `exercise_completions` (filter by `user_id`).
- **Reset one learner's progress:** delete their rows in `exercise_completions` using the Table Editor (the dashboard is allowed to do this; the website is not).
- **Add lessons or worlds:** exercise IDs must look like `world-lesson-letter`, for example `3-2-a`. The database only accepts that pattern (digits, dash, digits, dash, one lowercase letter).
- **Back up your data:** paid plans include daily backups. On the free plan, export regularly (Database → Backups, or `pg_dump`).

## How the security works (short version)

- The website only ever has the **public** key. What it can do is decided by the database rules (Row Level Security), not by the website.
- A learner can read only rows where `user_id` is their own, and can add a completion only for themselves. The website sends only `exercise_id`. The database fills in the user and the time.
- Nobody can edit or delete a completion from the website.
- XP, streaks and finished lessons are **calculated**, never stored, so there is no number to tamper with.
- Honest limit: exercise answers are checked in the learner's browser, so a determined learner could mark their own exercises as done. Do not use this for certificates or graded exams.
