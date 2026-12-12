# Shree Anna — A Millet Quick Service Restaurant (Loyalty PWA)

A mobile-first loyalty web app & staff counter portal built with **React + Vite + Tailwind CSS**, using a single swappable async data module (`src/data/store.js`) backed by `localStorage` for instant offline-ready demos.

---

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Staff / Admin PIN

- **Route:** `/admin` (also accessible via the **Staff** button in the top header)
- **Default PIN:** `1234`
- You can change the PIN anytime inside **Admin → Rules & Logs → Change Staff PIN**.

---

## How to Reset Demo Data

1. Open `/admin` and unlock with PIN (`1234` default).
2. Tap the **Rules & Logs** tab.
3. Scroll to **Demo Controls** and tap **Reset demo data** (tap twice to confirm).
4. This restores **Demo Customer** (`9999999999`) to **3 of 5 stamps** on *Millet Plain Dosa*, **80 of 100 points**, **6 past visits**, plus 2 additional demo customers, demo offers, and default rules.

---

## Custom Logo & Menu Photos

- **Brand Logo:** Place `/src/assets/logo.png` in the project — the app automatically detects and displays it instead of the text wordmark.
- **Menu Photos:** Place item photos in `/src/assets/menu/<item-id>.png` (or `.jpg`/`.webp`), e.g. `/src/assets/menu/millet-plain-dosa.png`.

---

## Deploy to Vercel or Netlify in 3 Steps

### Option A: Vercel
1. Push this project folder to a GitHub repository (or install Vercel CLI: `npm i -g vercel`).
2. Import the repository in [vercel.com](https://vercel.com) (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`) or run `vercel` in the project folder.
3. Ensure SPA rewrites route all paths (`/admin`, `/menu`, etc.) to `index.html` (or add a `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`).

### Option B: Netlify
1. Run `npm run build` to generate the `dist/` folder (or connect your Git repo on [netlify.com](https://netlify.com)).
2. Set Build Command to `npm run build` and Publish Directory to `dist`.
3. Add a `_redirects` file in `public/` containing `/* /index.html 200` so `/admin` and `/menu` work on direct reload.

---

## How to Print the Counter QR Code

1. Open `/admin` and unlock with your Staff PIN.
2. Go to the **Rules & Logs** tab.
3. Find **Printable Counter QR Standee** — it automatically encodes your live app URL.
4. Tap **Print Counter QR** (or use your browser's Print → Save as PDF) and place the printout at the billing counter.
