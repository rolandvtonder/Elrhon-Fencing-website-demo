# Elrhon Fencing website

22 pages, each prerendered to its own HTML file for Google, styled after the UPDRAFT reference and adapted to fencing and gates.

## Commands

```
npm install        # once
npm run dev        # work on it at http://localhost:5173
npm run build      # makes the finished site in dist/
npm run preview    # view the finished site at http://localhost:4173
npm run images     # re-process photos after adding new ones
```

## Changing things

| What | Where |
|------|-------|
| Phone, email, address, opening hours, Google rating, Facebook, website address | `src/site.ts` |
| Service pages (text, photos, FAQs, Google keywords) | `src/data/services.ts` |
| "What affects the price" on each service page | `priceFactors` at the bottom of `src/data/services.ts` |
| Guide pages (add a new guide by copying one) | `src/data/guides.ts` |
| Area pages and suburbs | `src/data/areas.ts` |
| Page titles and descriptions for Google | `src/routes.tsx` |
| Homepage slideshow photos | `slides` in `src/components/Hero.tsx` |
| Colours and fonts | `@theme` in `src/index.css` |

**Adding photos:** put the photo in `../media`, add a line to `src/data/photos.json` (the first number of the file name, a short name, a category and a description), then run `npm run images`.

## Client demo on GitHub Pages

The demo is at https://rolandvtonder.github.io/Elrhon-Fencing-website-demo/ .
Every push to `main` rebuilds and republishes it automatically
(`.github/workflows/deploy.yml`); watch progress under the repo's **Actions** tab.
The demo is marked `noindex`, so Google won't list it.

For the real launch on Alfonso's own domain, the normal `npm run build` (no
`BASE_PATH`) makes a site for the root of a domain. To try the demo build
locally, run in PowerShell (Git Bash mangles the `/...` path):

```
$env:BASE_PATH='/Elrhon-Fencing-website-demo/'; $env:VITE_NOINDEX='1'; npm run build
npm run preview -- --base /Elrhon-Fencing-website-demo/
```

## Going live

Upload everything inside `dist/` to the web host for elrhonfencing.co.za (cPanel, Netlify, Cloudflare Pages and similar all work). `404.html` is the not-found page.

The site assumes the address is `https://www.elrhonfencing.co.za`. If the live address has no `www`, change `SITE_URL` in `src/site.ts` and rebuild.

## After launch (SEO)

1. Add the site to Google Search Console and submit `/sitemap.xml`.
2. Claim or update the Google Business Profile with the same name, address and phone, and link it to the website.
3. Keep asking happy clients for Google reviews, and update `rating` in `src/site.ts` (currently 4.8 from 19) now and then. If you get the direct link to the reviews from the Google Business Profile, put it in `rating.url`.
4. Put the website link on the Facebook page.
