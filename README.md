# Planit — Launch Webpage

Static landing + SEO pages for [Planit](https://www.getplanit.app/), by Buildit Labs.

## Features

- Responsive landing (waitlist via Formspree)
- Spanish / multi-language switcher on the home page
- Legal pages at `/privacidad/` and `/terminos/` (indexed)
- Money pages, blog guides, and free tools (SEO sprint)
- Structured data, sitemap, Open Graph

## Project structure

| Path | Purpose |
|------|---------|
| `index.html` | Home / waitlist landing |
| `index.css` / `site.js` / `legal.js` | Landing styles, i18n, legal modals |
| `content.css` / `content.js` | Shared styles/scripts for SEO pages |
| `scripts/build-seo-pages.mjs` | Regenerates money/blog/tool pages |
| `scripts/build-legal-pages.mjs` | Regenerates the legal pages from `legal.js` |
| `assets/fonts/` | Outfit + DM Sans, self-hosted (no Google Fonts) |
| `assets/scenes/`, `assets/screens/` | Felt-monkey scenes and real app screenshots |
| `organizar-*/`, `dividir-gastos/`, … | Money pages |
| `blog/` | Guides |
| `herramientas/` | Free web tools |
| `privacidad/`, `terminos/` | Legal (static ES) |
| `sitemap.xml` | Search sitemap |
| `invite/`, `share/`, `open-app.*` | What people see when they open an app link without the app (set store URLs in `open-app.js` at launch) |
| `404.html` | Not found; redirects old `/invite/CODE` links |
| `.well-known/apple-app-site-association` | iOS Universal Links (replace `TEAMID` before go-live) |
| `.well-known/assetlinks.json` | Android App Links (replace SHA256 fingerprint from EAS) |

## Local preview

```bash
python3 -m http.server 8080
```

Open http://localhost:8080

## Regenerate SEO pages

```bash
node scripts/build-seo-pages.mjs
```

Legal pages (from `legal.js`):

```bash
node scripts/build-legal-pages.mjs
```

Prefer editing copy in `scripts/build-seo-pages.mjs` and regenerating.

## Deploy

**GitHub Pages** → `www.getplanit.app` (`CNAME`). Push to `main`.

After deploy: resubmit sitemap in [Google Search Console](https://search.google.com/search-console).

## Configuration

In `site.js`:

- `formspreeEndpoint`
- `contactEmail` / `supportEmail`

## Portada

`index.html` usa `index.css` (común) y además `home.css` y `home.js`, solo suyos:

- **Portada:** los monos y los mensajes caen con física propia, sin librerías. "Pon orden" los convierte en un plan. Con "reducir movimiento" activado no hay caída ni animaciones.
- **Ocasiones:** el fondo de la sección toma el color de cada escena (`data-bg`).
- **Pruébalo:** encuesta, reparto y MIA son demostraciones: no envían ni guardan nada.
- Los textos propios de la portada están al principio de `home.js`, en los seis idiomas.
- Las imágenes van en `assets/home/` (monos sueltos, con transparencia).
