import { loadNavigation, loadSite } from './content.js';

export async function initNav(currentPath) {
  const [nav, site] = await Promise.all([loadNavigation(), loadSite()]);

  const header = document.querySelector('.site-header');
  if (!header) return;

  const path = normalizePath(currentPath ?? window.location.pathname);

  const navHtml = nav.main
    .map((item) => {
      const href = item.href;
      const isCurrent =
        path === normalizePath(href) ||
        (href !== '/' && path.startsWith(normalizePath(href)));
      return `<li><a href="${href}"${isCurrent ? ' aria-current="page"' : ''}>${item.label}</a></li>`;
    })
    .join('');

  const logo = document.querySelector('.site-logo');
  if (logo) {
    logo.innerHTML = `<a href="/"><span class="mm">Mind</span> / <span class="bz">BlorgZorx</span></a>`;
    logo.querySelector('a').title = site.title;
  }

  const navEl = document.querySelector('.site-nav');
  if (navEl) {
    navEl.innerHTML = `<ul>${navHtml}</ul>`;
  }

  const toggle = document.querySelector('.nav-toggle');
  if (toggle && navEl) {
    toggle.addEventListener('click', () => {
      navEl.classList.toggle('is-open');
    });
  }

  const footer = document.querySelector('.site-footer');
  if (footer) footer.textContent = site.footer;
}

function normalizePath(p) {
  if (!p || p === '/') return '/';
  return p.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/\/$/, '') || '/';
}
