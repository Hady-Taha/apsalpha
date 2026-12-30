# APS Alpha — website redesign

A redesign of [apsalpha.com](https://apsalpha.com/) built with Vue 3 (Composition API), Vite, Tailwind CSS v4 and GSAP + ScrollTrigger. English and Arabic (RTL) are both included, on the same URLs as the original site (`/…` and `/ar/…`).

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

The site uses history-mode routing, so a production host has to serve `index.html` for unknown paths.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). The workflow passes the repository's sub-folder to Vite as `--base`, copies `index.html` to `404.html` so deep links open the app, and adds a `noindex` tag to the published copy so this concept stays out of search results. Image paths and the router read `import.meta.env.BASE_URL`, so the same code also runs from a domain root.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content/en.json`, `ar.json` | The original site's copy, word for word. Edit text here. |
| `src/content/ui.js` | Accessibility labels and form feedback messages. |
| `public/images/` | The original site's own photographs, converted to WebP in two sizes. |
| `src/styles/main.css` | Design tokens (colours, type) and shared classes: buttons, section tags, the corrugated `.ribs` texture, the `.stack` box behind photographs. |
| `src/lib/reveals.js`, `src/composables/useMotion.js` | Scroll animations. They are skipped for visitors who prefer reduced motion and cleaned up when a page unmounts. |
| `src/components/home/` | Home page sections. `HomeHero.vue` is the rounded full-screen photo panel the header rides on (container doors open on it on load); `HomeServices.vue` the six expanding service panels. |
| `src/pages/` | Services, service detail, news, article, contact, 404. |

## Forms

The quote and contact forms have no backend yet. Until one exists, submitting opens the visitor's mail app with the message addressed to `info@apsalpha.com`.

To post to an endpoint instead, create `.env.local`:

```
VITE_FORM_ENDPOINT=https://example.com/your-endpoint
```

The form values are then sent there as JSON.

## Presentation choices that differ from the original

- Headings typed in capitals on the original ("WE ARE A.P.S Alpha") are shown in sentence case. The words are unchanged (`src/lib/text.js`).
- The home page previews the six services, using the titles and excerpts from the Services page.
- A paragraph that appears twice in a row on the original Cargo Clearance page is shown once.
