import { loadStore } from './content.js';

export async function renderStore() {
  const store = await loadStore();
  const title = document.getElementById('store-title');
  const subtitle = document.getElementById('store-subtitle');
  const disclaimer = document.getElementById('store-disclaimer');
  const grid = document.getElementById('ad-grid');

  if (title) title.textContent = store.title;
  if (subtitle) subtitle.textContent = store.subtitle;
  if (disclaimer) disclaimer.textContent = store.disclaimer;

  if (!grid) return;

  grid.innerHTML = (store.ads ?? [])
    .map(
      (ad) => `
    <article class="ad-card">
      <span class="ad-badge">${escapeHtml(ad.badge ?? '')}</span>
      <h3>${escapeHtml(ad.headline)}</h3>
      <p>${escapeHtml(ad.body)}</p>
      <div class="ad-price">${escapeHtml(ad.price)}</div>
      <button type="button" class="ad-cta" data-ad="${escapeHtml(ad.id)}">${escapeHtml(ad.cta)}</button>
    </article>
  `
    )
    .join('');

  grid.querySelectorAll('.ad-cta').forEach((btn) => {
    btn.addEventListener('click', () => {
      alert('Purchase failed successfully. This product does not exist. Thank you for your confusion.');
    });
  });
}

function escapeHtml(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}
