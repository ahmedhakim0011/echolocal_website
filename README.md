# EchoLocal website

The landing page, blog, and legal and support pages, built with Next.js. `npm run build` writes a static site to `out/`, so it can go on any static host. It sets no cookies, has no analytics and makes no third-party requests.

## Commands

```bash
npm install
npm run dev       # http://localhost:4180
npm run build     # writes out/
npm run preview   # serves out/ at http://localhost:4181
```

The Content Security Policy only applies to builds, so test with `build` and `preview` before shipping.

## Before going live

1. **Domain:** set to `echolocal.ahmedbuildapps.com` in `lib/site.ts`. Point that hostname at wherever `out/` is hosted. `NEXT_PUBLIC_SITE_URL` overrides it for other environments.
2. **Jurisdiction:** set `jurisdiction` in `lib/site.ts`. Until then it shows as a highlighted bracket in the terms.
3. **Store links:** set `appStoreUrl` and `playStoreUrl` in `lib/site.ts`. The "Coming soon" badges then become links.
4. **Legal review:** have counsel read `/privacy` and `/terms`. They are based on `echo_local_app/docs/privacy-inputs.md` and have not been legally reviewed.
5. **Model host:** the privacy policy names Hugging Face, which is what `lib/` in the app uses today. Update it if the models move to your own CDN.
6. **Licenses:** `docs/license-inventory.md` asks you to confirm the FFmpeg build and license for the shipped version. Update `/licenses` if it differs.

## Project layout

| Path | What it holds |
| --- | --- |
| `app/` | Routes, plus `globals.css` (landing page styles) and `site.css` (everything else) |
| `components/landing/` | Interactive landing page parts: airplane switch, transcript demo, motion |
| `components/blog/visuals.tsx` | Article visuals: data flow, risk ladder, model chart, subtitle comparison |
| `content/posts/` | One file per article |
| `lib/images.ts` | Every outside photo, with its creator and license |
| `lib/site.ts` | Site settings and launch placeholders |

## Adding an article

1. Copy a file in `content/posts/` and edit its `meta` and body.
2. Register it in `lib/posts.ts`.
3. Put photos in `public/assets/blog/` and add each to `lib/images.ts`. The credit then appears on the article and on `/licenses`.

## Rules worth keeping

- **No inline `style` attributes in rendered HTML.** The CSP blocks them, so use classes, as the chart bars do.
- **Host images locally.** `img-src 'self'` blocks anything else, and it keeps the "no third-party requests" claim true.
- **Check photo licenses one by one.** Unsplash+ images look free in search results but aren't.
# echolocal_website
