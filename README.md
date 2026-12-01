# ASHRAFOV. — Official Personal Website (`ashrafov.com`)

Production-ready, zero-dependency static personal website for **Amir Ashrafov**, built with semantic HTML5, modern CSS, and vanilla JavaScript for deployment on **Cloudflare Workers** (Static Assets).

## Included Files

- `index.html` — Semantic HTML5 structure, SEO & Open Graph metadata, multilingual attributes, and sections (`HOME`, `SOCIALS`, `CONTACT`, `SUPPORT`).
- `styles.css` — Dark-first minimalist styling (`#080808` primary background, graphite surfaces, restrained red accents), responsive mobile-first layout, and `prefers-reduced-motion` support.
- `script.js` — Multilingual engine (`EN` / `RU` / `UZ`) with automatic browser language detection, `localStorage` persistence, mobile navigation drawer, scroll-spy, and USDT (TRC20) clipboard copy with live status feedback.
- `favicon.svg` — Custom geometric monochrome + red accent vector favicon.
- `README.md` — Project overview and Cloudflare Workers + GitHub deployment guide.

## Multilingual Behavior

- Language selector order in the header: `EN` → `RU` → `UZ`.
- On initial visit (when `localStorage` has no `ashrafov_lang` entry), `navigator.languages` / `navigator.language` is checked for `en`, `ru`, or `uz`, defaulting to `en` for all other languages.
- Manual language selection is stored in `localStorage` under `ashrafov_lang` and always overrides automatic browser detection on subsequent visits.

## Cloudflare Workers + GitHub Deployment

1. **Commit files to the repository root**
   Place `index.html`, `styles.css`, `script.js`, `favicon.svg`, and `README.md` directly in the root of your GitHub repository (or inside your configured static assets directory, e.g., `./`).

2. **Configure `wrangler.jsonc` (if using Wrangler / Workers Static Assets)**
   Ensure your Worker configuration points `assets.directory` to the folder containing these five static files:
   ```jsonc
   {
     "name": "ashrafov-com",
     "compatibility_date": "2026-01-01",
     "assets": {
       "directory": "./"
     }
   }
   ```

3. **Deploy via GitHub Integration or CLI**
   - **GitHub CI/CD:** Push to your production branch; Cloudflare Workers automatically builds and serves the static assets from the root domain (`ashrafov.com`).
   - **Manual CLI:** Run `npx wrangler deploy` from the repository root.
