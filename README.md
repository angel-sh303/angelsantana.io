# angelsantana.io

Personal site of Angel Santana Hernandez. Built with [Astro](https://astro.build), deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Editing content

The work story (home page "The story so far" and the **/work** page) lives in **`src/data/work.ts`**. Anything written as `soon('...')` shows on the site as a soft "Coming soon" note; replace the whole `soon(...)` with a plain string once you have the real text. Search the file for `soon(` to find them all.

Most other copy lives in **`src/data/site.ts`**: bio, experience, project, notes, now, toolbox and contact. Change it there, push, and the site redeploys.

- **Headshot:** add a square photo at `public/headshot.jpg`, then set `person.headshot = 'headshot.jpg'`.
- **Off the clock photos:** add images under `public/photos/` and set each `src` in `offTheClock.photos`.
- **Resume:** replace `public/resume.pdf`.
- **Social preview:** `public/og.png` (1200 × 630).

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Globe data

The globe on /about uses world-atlas (country borders) and `src/data/geo/admin1.json`: Natural Earth admin-1 lines (states, provinces, regions), trimmed to the countries in `places.trips` and simplified with mapshaper. If you add a trip in a new country, regenerate it from `ne_10m_admin_1_states_provinces_lines.geojson` with that country included. Both load only when someone zooms in.

## Theme and motion

- Light mode: warm off-white with a forest-green accent. Dark mode: graphite with an amber accent. Tokens are at the top of `src/styles/global.css`.
- The toggle remembers each visitor's choice; first visits follow the system setting.
- The space background (`src/components/Starfield.astro`) is pure CSS and switches off for visitors who prefer reduced motion.

## Custom domain (connected Nov 2026)

The site is served at https://angelsantana.io. For reference, the setup was:

1. In the old `iamAngelSH` site repo: Settings → Pages → remove the custom domain, then archive the repo.
2. GitHub → your profile Settings → Pages → **Add a domain** `angelsantana.io`, and add the TXT record it gives you at Squarespace to verify it.
3. At Squarespace DNS, point the domain at GitHub Pages:
   - `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `AAAA` records for `@`: 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
   - `CNAME` for `www` → `angel-sh303.github.io`
4. In this repo's workflow (`.github/workflows/deploy.yml`), delete `BASE_PATH` and set `SITE_URL: https://angelsantana.io`.
5. This repo → Settings → Pages → Custom domain `angelsantana.io`, then tick **Enforce HTTPS** once the certificate is issued.
