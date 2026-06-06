import { loadUniverse, findComic, comicUrl } from './content.js';

export async function renderComicGrid(container, universeId, { featuredOnly = false } = {}) {
  const universe = await loadUniverse(universeId);
  let series = universe.series ?? [];

  if (featuredOnly && universe.featured?.length) {
    series = series.filter((s) => universe.featured.includes(s.id));
  }

  if (!series.length) {
    container.innerHTML = '<p class="empty-state">No comics yet. Add entries in content/' + universeId + '.json</p>';
    return;
  }

  container.innerHTML = series
    .map(
      (comic) => `
    <a href="${comicUrl(universeId, comic.slug)}" class="comic-card">
      <img class="comic-card-cover" src="${comic.cover}" alt="${escapeAttr(comic.title)} cover" loading="lazy" />
      <div class="comic-card-body">
        <h3>${escapeHtml(comic.title)}</h3>
        <p>${escapeHtml(comic.summary)}</p>
        <div class="comic-card-meta">${comic.date ?? ''}</div>
        ${renderTags(comic.tags)}
      </div>
    </a>
  `
    )
    .join('');
}

export async function initComicReader(universeId) {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const container = document.getElementById('reader-root');
  if (!container || !slug) {
    if (container) container.innerHTML = '<p>Missing comic slug in URL.</p>';
    return;
  }

  const universe = await loadUniverse(universeId);
  const comic = findComic(universe, slug);

  if (!comic) {
    container.innerHTML = `<p>Comic not found: ${escapeHtml(slug)}</p>`;
    return;
  }

  document.title = `${comic.title} — ${universe.name}`;

  const titleEl = document.getElementById('reader-title');
  if (titleEl) titleEl.textContent = comic.title;

  const summaryEl = document.getElementById('reader-summary');
  if (summaryEl) summaryEl.textContent = comic.summary;

  const pages = comic.pages ?? [];
  const pagesEl = document.getElementById('reader-pages');
  if (pagesEl) {
    pagesEl.innerHTML = pages
      .map(
        (src, i) => `
      <figure class="reader-page" data-page="${i + 1}">
        <img src="${src}" alt="${escapeAttr(comic.title)} page ${i + 1}" loading="${i === 0 ? 'eager' : 'lazy'}" />
      </figure>
    `
      )
      .join('');
  }

  initPageNav(pages.length);
}

function initPageNav(totalPages) {
  if (totalPages <= 1) return;

  const pages = document.querySelectorAll('.reader-page');
  let current = 0;

  const prev = document.getElementById('page-prev');
  const next = document.getElementById('page-next');
  const indicator = document.getElementById('page-indicator');

  function show(index) {
    current = Math.max(0, Math.min(index, totalPages - 1));
    pages.forEach((p, i) => {
      p.style.display = i === current ? 'block' : 'none';
    });
    if (prev) prev.disabled = current === 0;
    if (next) next.disabled = current === totalPages - 1;
    if (indicator) indicator.textContent = `Page ${current + 1} of ${totalPages}`;
    pages[current]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  pages.forEach((p, i) => {
    p.style.display = i === 0 ? 'block' : 'none';
  });

  prev?.addEventListener('click', () => show(current - 1));
  next?.addEventListener('click', () => show(current + 1));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  show(0);
}

function renderTags(tags) {
  if (!tags?.length) return '';
  return `<div class="tag-list">${tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>`;
}

function escapeHtml(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

function escapeAttr(s) {
  return escapeHtml(s).replace(/"/g, '&quot;');
}
