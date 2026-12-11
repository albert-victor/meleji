import { escapeHtml } from '../utils/html.js';
import { CARD_PHOTO_SHADE } from './cards/shared.js';
import { HOME_GALLERY_HIGHLIGHTS } from '../data/home-gallery-highlights.js';
import { renderButton } from './button.js';

export function renderHomeGalleryHighlightsSection() {
  const tiles = HOME_GALLERY_HIGHLIGHTS.map(
    (tile, i) => `
    <figure class="home-gallery-highlights__tile meleji-card-photo" data-reveal style="--reveal-delay: ${i % 6}">
      <img src="${tile.src}" alt="${escapeHtml(tile.alt)}" width="480" height="360" loading="lazy" decoding="async" />
      ${CARD_PHOTO_SHADE}
    </figure>`,
  ).join('');

  return `
  <section class="home-section home-gallery-highlights" id="gallery-highlights" aria-labelledby="gallery-highlights-title">
    <div class="container">
      <header class="section-head section-head--center" data-reveal>
        <p class="editorial-eyebrow">From the archive</p>
        <h2 id="gallery-highlights-title">Gallery <em>highlights</em></h2>
        <p class="section-head__desc">Team days, coffee routes, rooms, cultural visits, and roads out of Arusha — a few frames from the full gallery.</p>
      </header>
      <div class="home-gallery-highlights__grid" data-reveal style="--reveal-delay: 1">
        ${tiles}
      </div>
      <p class="home-gallery-highlights__cta" data-reveal style="--reveal-delay: 2">
        ${renderButton({ label: 'View full gallery', href: '/pages/gallery/', variant: 'secondary', slide: false })}
      </p>
    </div>
  </section>`;
}

export function mountHomeGalleryHighlights() {
  const mount = document.querySelector('[data-home-gallery-highlights]');
  if (!mount) return;
  mount.outerHTML = renderHomeGalleryHighlightsSection();
}