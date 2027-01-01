# Evil Among Us — Press Kit Website

A responsive, static press-kit website for **Evil Among Us** by SupaAddictive Studios. Built with plain HTML, CSS and JavaScript; no build step or framework is required.

## Preview locally

Open `index.html` in a browser, or run a simple local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Cloudflare Pages from GitHub

1. Create a new GitHub repository (for example, `evil-among-us-presskit`).
2. Upload **the contents of this folder** to the repository root. `index.html` must be at the root.
3. In Cloudflare, open **Workers & Pages → Create application → Pages → Connect to Git**.
4. Select the GitHub repository and configure:
   - **Production branch:** `main` (or your default branch)
   - **Framework preset:** `None`
   - **Build command:** leave empty
   - **Build output directory:** `/` (repository root)
5. Click **Save and Deploy**. Cloudflare will publish the site and provide a `*.pages.dev` URL.
6. Optional: add your own domain under the Pages project **Custom domains** tab.

## Art direction

The visual theme follows the supplied *Evil Among Us Illustrated Pitch Deck*: moonlit midnight-blue environments, cinematic village artwork, distressed parchment-like serif display type, condensed navigation labels, and rough blood-red accents. The cover artwork was extracted and cropped for the website hero.

## Included

- `index.html` — page content and SEO/social metadata
- `styles.css` — responsive dark horror / antique-gold visual theme
- `script.js` — mobile navigation and screenshot lightbox
- `assets/` — extracted key art, gameplay images, end-screen concepts and the original PDF press kit

## Content notes

Text and game details follow the supplied 4-page *Evil Among Us Press Kit*. The site describes the project as a playable prototype and keeps roadmap target dates as “to be announced”. The PDF and end-screen concepts note that key art / end-screen concepts use AI-assisted imagery.

Before public launch, add an official press contact or social links if you want them displayed. None were supplied in the source press kit, so this template does not invent contact details.
