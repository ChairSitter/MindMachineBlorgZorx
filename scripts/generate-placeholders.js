import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', 'public', 'images');

const comics = [
  { dir: 'mind-machine/comics/boot-sequence', title: 'Boot Sequence', theme: 'mm', pages: 2 },
  { dir: 'mind-machine/comics/synapse-patrol', title: 'Synapse Patrol', theme: 'mm', pages: 1 },
  { dir: 'blorgzorx/comics/treaty-twin-thrones', title: 'Treaty of the Twin Thrones', theme: 'bz', pages: 2 },
  { dir: 'val-bernhard/comics/sunday-funnies', title: 'Sunday Funnies', theme: 'vb', pages: 1 },
];

const themes = {
  mm: { bg: '#0a1628', accent: '#4fc3f7', text: '#e3f2fd' },
  bz: { bg: '#1a1028', accent: '#b388ff', text: '#f3e5f5' },
  vb: { bg: '#f5f0e6', accent: '#2c2416', text: '#2c2416' },
};

function svgPage(title, pageNum, total, t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1100">
  <rect width="800" height="1100" fill="${t.bg}"/>
  <rect x="40" y="40" width="720" height="1020" fill="none" stroke="${t.accent}" stroke-width="3" stroke-dasharray="12 8"/>
  <text x="400" y="120" text-anchor="middle" font-family="system-ui,sans-serif" font-size="36" fill="${t.accent}">${title}</text>
  <text x="400" y="180" text-anchor="middle" font-family="system-ui,sans-serif" font-size="22" fill="${t.text}" opacity="0.7">Page ${pageNum} of ${total}</text>
  <text x="400" y="540" text-anchor="middle" font-family="system-ui,sans-serif" font-size="18" fill="${t.text}" opacity="0.5">Replace with your comic art</text>
  <text x="400" y="580" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" fill="${t.text}" opacity="0.4">public/images/…</text>
</svg>`;
}

function svgCover(title, t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 533">
  <rect width="400" height="533" fill="${t.bg}"/>
  <rect x="20" y="20" width="360" height="493" fill="none" stroke="${t.accent}" stroke-width="4"/>
  <text x="200" y="260" text-anchor="middle" font-family="system-ui,sans-serif" font-size="24" fill="${t.accent}">${title}</text>
  <text x="200" y="310" text-anchor="middle" font-size="14" fill="${t.text}" opacity="0.6">COVER</text>
</svg>`;
}

for (const c of comics) {
  const dir = path.join(root, c.dir);
  fs.mkdirSync(dir, { recursive: true });
  const t = themes[c.theme];
  fs.writeFileSync(path.join(dir, 'cover.svg'), svgCover(c.title, t));
  for (let i = 1; i <= c.pages; i++) {
    fs.writeFileSync(
      path.join(dir, `page-${String(i).padStart(2, '0')}.svg`),
      svgPage(c.title, i, c.pages, t)
    );
  }
}

console.log('Placeholder comics generated.');
