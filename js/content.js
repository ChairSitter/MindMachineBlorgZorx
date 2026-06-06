/**
 * Load JSON content from /content/ (served via Vite from project root).
 */

const CONTENT_BASE = '/content';

export async function loadJson(path) {
  const res = await fetch(`${CONTENT_BASE}/${path}`);
  if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`);
  return res.json();
}

export async function loadSite() {
  return loadJson('site.json');
}

export async function loadNavigation() {
  return loadJson('navigation.json');
}

export async function loadUniverse(id) {
  const file = `${id}.json`;
  return loadJson(file);
}

export async function loadStore() {
  return loadJson('store.json');
}

export async function loadAbout() {
  return loadJson('about.json');
}

export function findComic(universe, slug) {
  return universe.series?.find((s) => s.slug === slug) ?? null;
}

export function comicUrl(universeId, slug) {
  const bases = {
    'mind-machine': '/mind-machine/comic.html',
    blorgzorx: '/blorgzorx/comic.html',
    'val-bernhard': '/val-bernhard/comic.html',
  };
  const base = bases[universeId];
  if (!base) return '#';
  return `${base}?slug=${encodeURIComponent(slug)}`;
}

export function universeIndexUrl(universeId) {
  const paths = {
    'mind-machine': '/mind-machine/',
    blorgzorx: '/blorgzorx/',
    'val-bernhard': '/val-bernhard/',
  };
  return paths[universeId] ?? '/';
}
