# Pipo production SEO and sharing

Production domain: https://pipo-dsa.vercel.app/

This update does not change Supabase, accounts, progress or curriculum.

## Local update and deploy

Extract the patch at repository root, preserving your local `.env`, `.env.local`, `.git` and `.vercel` directories/files. The existing Vercel build configuration is preserved and explicitly uses `npm run build`; its postbuild generates route-specific HTML for public pages. Do not switch to `vite build` directly.

```powershell
npm run build
npm run lint
vercel --prod
```

After the deployment, check the public URLs:
- https://pipo-dsa.vercel.app/
- https://pipo-dsa.vercel.app/robots.txt
- https://pipo-dsa.vercel.app/sitemap.xml
- https://pipo-dsa.vercel.app/pipo-social-preview.png

## Supabase redirects

Supabase Authentication > URL Configuration:
- Site URL: https://pipo-dsa.vercel.app
- Redirect URLs: https://pipo-dsa.vercel.app/login and https://pipo-dsa.vercel.app/reset-password
- Keep http://localhost:5173/** for local development.

Set Vercel production `VITE_SITE_URL` to https://pipo-dsa.vercel.app and redeploy. Test an actual account confirmation, login, progress save and password reset. Keep the public Supabase key and URL in Vercel variables; never add a service-role key.

## Submit to Google

1. Open https://search.google.com/search-console and add a **URL prefix** property: https://pipo-dsa.vercel.app/
2. Select HTML tag verification. Google gives you a unique meta tag. Add that exact tag inside the project `index.html` head, then redeploy. Click Verify. Do not invent a verification code.
3. In Sitemaps, submit `sitemap.xml`.
4. In URL Inspection, inspect the homepage and click Request indexing. Inspect the other public pages as needed. Actual indexing and rankings are determined by Google and are not guaranteed.

## Social link previews

The title, description, Open Graph and Twitter/X metadata are present in the initial HTML, including the 1200x630 branded PNG. The preview design uses an actual screenshot of Pipo and its original logo. Messaging apps and social platforms may cache earlier versions. Refresh previews using the platform's debugger or share again after the cache refreshes.

## What is indexed

The sitemap contains the homepage, public roadmap, demo, Arena and pattern notebook. Account, protected learning and dashboard routes are excluded from the sitemap and return noindex on Vercel. Public pages get route-specific canonical URLs at build time. No private lesson or account data is included.

Only Vercel rewrite configuration is adjusted by this patch; other hosting platforms may require equivalent rewrite rules. The application is still client-rendered React and crawlers may need to execute JavaScript for the interactive content.
