# Shop Manager

A cartoon collision-repair shop game for phone and iPad. Fix customer cars with swipe mini-games, earn stars on 30 levels per shop, grow from Rusty's one-bay corner shop to a prestige restoration studio, and flip auction wrecks (there is always a catch).

## Layout

- `public/`: the game. `index.html` is self-contained (inline JS/CSS/SVG art); `manifest.webmanifest` and `icons/` make it installable with Share → Add to Home Screen.
- `build.py`: copies `public/` into `dist/`.
- `.github/workflows/deploy.yml`: every push to `main` builds and deploys `dist/` to the Cloudflare Pages project `game-shop-manager` (Direct Upload) with wrangler.

Saves live in the browser's `localStorage` on each device, so there is no worker, database or secret.

## One-time setup

1. Cloudflare → Workers & Pages → Create → Pages → Upload assets. Name it `game-shop-manager` and upload any placeholder file.
2. In this repo, go to Settings → Secrets and variables → Actions and add `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` (the token needs Cloudflare Pages: Edit).
3. Push to `main` or use Actions → Run workflow. The game goes live at `game-shop-manager.pages.dev`.

## Local test

```bash
python3 build.py && python3 -m http.server -d dist 8000
```
