# Victor's Digital Frontier — 3D Interactive Portfolio

An interactive 3D island portfolio built with React, Three.js, React Three Fiber, and Tailwind CSS, featuring themed districts, grounded in-world info screens, and an accessible Quick View mode.

## Features

- **3D Island Exploration**: Walkable terrain with themed districts — Landing Platform, Central Hub, Origin House (About), Tech Workshop (Skills), Project District (EcoTrade, SolarPump, ViralLink, ProBoost), Career Ridge (Experience & Education), Signal Station (Contact & CV), and Socials Centre.
- **In-World Display Screens & Auto-Focus**: Approaching a station activates its 3D display screen and smoothly frames the camera on the readout, with contextual action buttons in a non-blocking bottom bar.
- **Kinematic Collision & Camera Occlusion**: Explicit `<Collider>` registry for solid objects, slope/step limits, out-of-bounds respawn, and raycast camera occlusion handling.
- **Adaptive Performance (Lite Mode)**: Automatic device capability check, runtime frame-time watchdog, WebGL context-loss fallback, and a manual **Graphics: Lite / Full** toggle in the top bar.
- **Accessible Quick View**: Full text-based view reachable from the intro screen, top navigation, skip link, or `#quickview/<section>` URL hashes (`about`, `skills`, `projects`, `experience`, `education`, `contact`, `socials`).

## Tech Stack

- **Framework**: React 19 + Vite 7
- **3D Engine**: Three.js, `@react-three/fiber`, `@react-three/drei`, `@shadergradient/react`
- **Styling & Icons**: Tailwind CSS v4, `lucide-react`

## Local Development

### Prerequisites

- Node.js 18+ (20+ recommended)
- npm

### Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production (outputs to dist/)
npm run build

# 4. Preview the production build locally
npm run preview
```

## Updating Portfolio Content

All portfolio copy and station data live in `src/data/`:

- `src/data/portfolio.js` — owner info, headlines, district metadata, and barrel exports
- `src/data/projects.js` — project cards, descriptions, technologies, and links
- `src/data/skills.js` — Tech Workshop skill stations
- `src/data/experience.js` — Career Ridge work history pods
- `src/data/education.js` — degrees, certifications, and languages
- `src/data/contact.js` — email, phone, social URLs, and CV path (`public/cv/`)

## Deployment Guide

`npm run build` generates a static production bundle in `dist/` with Three.js split into a dedicated vendor chunk via `vite.config.js`. Any static hosting provider can serve `dist/`.

### Option 1: Vercel (Recommended)

1. Push your repository to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import `Vkey-karis/3D-Portfolio`.
3. Confirm the build settings (auto-detected by Vite):
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. Every push to `main` will automatically redeploy.

### Option 2: Netlify

1. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
2. Connect your GitHub repository and set:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
3. Click **Deploy site**.

### Option 3: Cloudflare Pages

1. In the Cloudflare dashboard, go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select the repository and configure:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. Deploy.

### Option 4: GitHub Pages

If deploying to `https://<username>.github.io/3D-Portfolio/` (a repository subpath rather than a custom root domain):

1. Set `base: '/3D-Portfolio/'` in `vite.config.js`:
   ```js
   export default defineConfig({
     base: '/3D-Portfolio/',
     plugins: [react(), tailwindcss()],
     // ...
   });
   ```
2. Build and publish `dist/` using GitHub Actions (e.g. `actions/deploy-pages`) or `gh-pages`:
   ```bash
   npm run build
   npx gh-pages -d dist
   ```
3. In your GitHub repository **Settings → Pages**, set the source to the deployed branch (`gh-pages`) or **GitHub Actions**.

### Post-Deployment Checklist

- Verify `public/cv/Victor_Kariuki_Kamau_CV.pdf` and `public/images/victor-graduation.jpg` load with HTTP 200.
- Test `#quickview/projects` and `#quickview/contact` deep-links.
- Test on a mobile device or throttled browser to confirm Lite Mode and Quick View fallback work smoothly.
