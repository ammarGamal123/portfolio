# Ammar Hammad — Portfolio

A fast, dependency-free portfolio for a .NET backend engineer. Plain HTML, CSS, and JavaScript — no
build step, no framework. Dark theme by default with a light-mode toggle.

## Structure

```
.
├── index.html                  Main single-page portfolio
├── cv.html                     ATS-optimized, print-ready CV (Print → Save as PDF)
├── 404.html                    Branded 404 fallback page
├── CNAME                       Custom domain config (ammar-hammad.dev)
├── robots.txt                  Search engine crawler rules
├── sitemap.xml                 XML sitemap for SEO
├── work/
│   ├── tracktoimprove.html     TrackToImprove case study
│   └── ammar-pos.html          AMMAR POS case study
├── assets/
│   ├── css/style.css           Design system + all styles
│   ├── js/main.js              Theme, nav, reveal, copy, print
│   ├── img/ammar.jpg           Hero portrait
│   └── img/favicon.svg         Monogram favicon
└── README.md
```

## Typography

Four families, each with one job:

| Role | Family | Weights loaded |
|---|---|---|
| Display / headings | Space Grotesk | 500, 600, 700 |
| Body / UI | Inter | 400, 500, 600, 700 |
| Technical labels, stats, receipt | JetBrains Mono | 400, 500, 600, 700 |
| Arabic runs | IBM Plex Sans Arabic | 400, 500, 600, 700 |

Every Arabic string carries `lang="ar"` so it always resolves to IBM Plex Sans Arabic instead of an
OS fallback. Real weights are loaded for every weight used — no synthetic bold. Functional micro-labels
use a 10–11 px floor; only the decorative thermal-receipt internals stay smaller.

## Preview locally

From the project root:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000. (Opening `index.html` directly also works, but a local server better
matches production.)

## Replace the photo

The hero uses `assets/img/ammar.jpg` (currently a headshot at 886 × 1181). To swap it:

1. Save the new headshot as `assets/img/ammar.jpg`.
2. Recommended crop: **4:5 portrait**, around **800 × 1000 px**, face in the upper third.
3. Keep the file under ~300 KB for fast loading (compress with Squoosh or TinyPNG).

## Deploy

Any static host works. The paths are relative, so the site runs from a root domain or a subpath.

### Cloudflare Pages (recommended, free)

1. Push this folder to a GitHub repository.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Build command: *(leave empty)* · Output directory: `/`.
4. Under **Custom domains**, add `ammar-hammad.dev` (if you own `ammar-hammad.dev`, Cloudflare DNS routes it automatically). Free SSL/HTTPS is provisioned automatically.

### GitHub Pages (free, `CNAME` already included)

1. Push to a GitHub repository.
2. **Settings** → **Pages** → Deploy from branch → `main` / `/ (root)`.
3. Because `CNAME` (`ammar-hammad.dev`) is already in the repo, GitHub Pages automatically binds it.

> **Note on `.dev` domains:** Hosting on Cloudflare Pages, GitHub Pages, or Netlify is 100% free. However, the `.dev` top-level domain itself (`ammar-hammad.dev`) is a paid domain (~$12/year if you don't own it yet). If you want a **100% $0 domain + hosting**, you can use `ammar-hammad.pages.dev`, `<username>.github.io`, or a free developer subdomain like `ammar-hammad.is-a.dev` (via [is-a.dev](https://is-a.dev)).

### Netlify / Vercel

Drag-and-drop the folder (Netlify) or import the repo with no build command.

## Updating content

- **Hero, stats, work cards, experience, skills, contact:** `index.html`
- **Case studies:** `work/tracktoimprove.html`, `work/ammar-pos.html`
- **CV:** `cv.html` — edit the HTML, then use **Print → Save as PDF** to regenerate a PDF.

Keep the numbers consistent if projects change:

| Metric | Where |
|---|---|
| 107 live endpoints · 93 use cases · 977 tests | TrackToImprove (ترقّي · Taraqqi) — live Scalar OpenAPI docs |
| 293 passing tests · 0.45 ms dashboard · 0.0% print failures | AMMAR POS v0.3.5 (Live Production) |
| 1,270 automated tests | 977 + 293, used in hero stats & CV |
| 2,000+ problems solved | Competitive programming |

## Notes

- The CV in `cv.html` is the source of truth and includes the updated project numbers. The old PDF
  resume in Downloads is out of date (91 endpoints / 657 tests).
- AMMAR POS is a proprietary client system, so its case study has no public repository link. The
  `ammar-pos` GitHub URL is not currently public — do not re-add it unless the repo is published.
- Fonts load from Google Fonts; everything else is local and works offline.
- Links to verify after a domain change: WhatsApp, email, LinkedIn, GitHub, and the case-study paths.
