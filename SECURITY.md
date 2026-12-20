# Security policy

## Supported version

Security fixes target the current maintained branch and latest release. Older versions may not receive patches.

## Reporting a vulnerability

Do not open a public issue with exploit details, secrets, or learner data. Use GitHub's **Security → Report a vulnerability** feature if private vulnerability reporting is enabled. Otherwise contact the maintainer privately using contact details on their GitHub profile, or request a private channel without disclosing the vulnerability.

Please include the affected version, reproduction steps, impact, and a minimal proof of concept using a test account and synthetic data. Do not access other users' accounts or data. Allow the maintainer time to investigate before publishing details. No response-time or bounty is promised.

## Security model and limitations

- Supabase Auth manages account sessions. RLS and column-level database grants restrict profile updates and exercise completions.
- Only the public Supabase publishable/anon key belongs in the frontend; secret keys and service-role keys must remain server-side.
- Exercise execution and results are client-side, so XP is not a trusted certification or examination score.
- Demo accounts are browser-local and not real authentication. Do not enable demo authentication for public production builds.
- Use a test Supabase project for security testing. Keep dependencies current, configure custom SMTP and rate limits, and check deployment security headers before accepting public registrations.
