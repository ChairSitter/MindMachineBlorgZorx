# Web Admin Guide — The Mind Machine / BlorgZorx

This site is a static comic hub. You add comics by editing JSON and dropping images into folders—no code changes required for normal updates.

## Quick start

1. Run the site locally: `npm install` then `npm run dev`
2. Open http://localhost:5173
3. Add your art under `public/images/`
4. Register the comic in the matching `content/*.json` file

## Folder map

```
content/                    ← Comic listings & site copy (JSON)
  mind-machine.json
  blorgzorx.json
  val-bernhard.json
  store.json                ← Fake store ads
  about.json                ← About page sections
  navigation.json           ← Top nav links
  site.json                 ← Site title & footer

js/                         ← Site scripts (do not move to public/)
public/images/              ← All artwork
  mind-machine/comics/<slug>/
  blorgzorx/comics/<slug>/
  val-bernhard/comics/<slug>/
```

## Add a new comic strip

### 1. Create an image folder

Example for Mind Machine:

```
public/images/mind-machine/comics/my-new-story/
  cover.jpg          (or .png / .webp / .svg)
  page-01.jpg
  page-02.jpg
```

Use consistent names. The reader loads images in the order listed in JSON.

### 2. Add an entry to the universe JSON

Edit `content/mind-machine.json` (or `blorgzorx.json` / `val-bernhard.json`):

```json
{
  "id": "mm-003",
  "title": "My New Story",
  "slug": "my-new-story",
  "summary": "One-line description for the catalog card.",
  "cover": "/images/mind-machine/comics/my-new-story/cover.jpg",
  "date": "2026-06-04",
  "tags": ["optional", "tags"],
  "pages": [
    "/images/mind-machine/comics/my-new-story/page-01.jpg",
    "/images/mind-machine/comics/my-new-story/page-02.jpg"
  ]
}
```

**Important fields:**

| Field | Purpose |
|-------|---------|
| `id` | Unique ID within that universe (e.g. `mm-003`) |
| `slug` | URL-safe name; used in comic links |
| `cover` | Thumbnail on the universe index page |
| `pages` | Array of image paths, in reading order |

The comic will appear at:

`/mind-machine/comic.html?slug=my-new-story`

### 3. Optional: feature on homepage

Add the comic's `id` to the `featured` array in the same JSON file if you add homepage featured sections later.

## Single-page vs multi-page

- **One image** — `pages` array with one path
- **Several pages** — add more paths; reader shows Previous/Next and arrow keys

## Store (fake ads)

Edit `content/store.json`. Each object in `ads`:

```json
{
  "id": "ad-007",
  "headline": "Product Name",
  "body": "Goofy description.",
  "cta": "Button text",
  "price": "$0.00",
  "badge": "Small label"
}
```

## About page

Edit `content/about.json` — each object in `sections` has `heading` and `body`.

## Navigation

Edit `content/navigation.json` to add/remove/reorder top menu links.

## Image tips

- Recommended page width: **800–1200px** (height varies)
- Formats: JPG, PNG, WebP, SVG
- Paths always start with `/images/...` (served from `public/images/`)

## Deploy

```bash
npm run build
```

Upload the `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, etc.). The build copies `content/` into `dist/content/` automatically.

## Regenerate placeholder art

Sample SVG placeholders can be recreated:

```bash
node scripts/generate-placeholders.js
```

Replace them with your real comic files and update JSON paths accordingly.
