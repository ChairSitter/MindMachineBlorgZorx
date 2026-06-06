# The Mind Machine / BlorgZorx

A split-universe comic website:

- **The Mind Machine** — black & blue retro-future robotic brain
- **BlorgZorx** — purple (Mr. Blorg) & green (Mr. Zorx) dual empire
- **Val & Bernhard** — retro newspaper strip
- **Store** — goofy fake AI product ads
- **About** — universe info & admin pointers

## Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Production build

```bash
npm run build
npm run preview
```

## Content management

See **[ADMIN.md](./ADMIN.md)** for how to add comics, images, store ads, and navigation without touching HTML.

## Project structure

| Path | Role |
|------|------|
| `content/*.json` | Comic catalogs, copy, nav |
| `public/images/` | Art assets |
| `public/css/`, `public/js/` | Styles & scripts |
| `index.html` | Split landing page |
| `mind-machine/`, `blorgzorx/`, `val-bernhard/` | Universe hubs + readers |
| `store/` | Fake ad storefront |
