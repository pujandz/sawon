# sawon

The website of Sawon Saha, sawonsaha.com. Next.js, hosted on Vercel.

- All wording is in `src/content.ts`.
- Each case study has its own address, `/<slug>/`. On the home page the same case opens over the sheet and takes that address.
- `node scripts/case-media.mjs [slug]` redraws a case study's pictures and hover film from `src/content.ts`. It needs ffmpeg and Playwright with Chromium.
