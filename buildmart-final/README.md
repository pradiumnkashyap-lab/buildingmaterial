# BuildMart — Final Ready-to-Deploy (Vercel)

This ZIP is configured to deploy cleanly on Vercel with **no 404** and **no white screen**.

## What’s included
- Vite + React + Tailwind
- `HashRouter` to avoid routing issues on static hosts
- Assets served from `/public/assets` (safe in production)
- `vercel.json` for SPA rewrites
- ErrorBoundary for friendlier errors

## Local run
```
npm install
npm run dev
```
Build locally:
```
npm run build
```

## Deploy to Vercel (best path)
1. Create a new GitHub repo and upload the contents of this ZIP (files at the **repo root**).
2. On Vercel: **New Project → Import from GitHub**.
3. Framework: **Vite** (auto-detected)
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Deploy ✓

That’s it — enjoy!
