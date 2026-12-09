import { liveDestinations } from '../data/published/destinations.js';
import { liveSafariPackages } from '../data/published/packages.js';
import { renderDestinationCard } from '../components/cards/destination-card.js';
import { renderSafariPackageCard } from '../components/cards/package-card.js';
import { bindVisibleInterval } from './visibility-interval.js';

const CAROUSEL_INTERVAL_MS = 6500;
const SCROLL_BREAKPOINT_PX = 900;
const HOME_PACKAGE_COUNT = 10;

const TOP_DESTINATION_SLUGS = [
  'tarangire-national-park',
  'ngorongoro-crater',
  'mount-kilimanjaro-national-park',
  'serengeti-national-park',
  'lake-manyara-national-park',
  'arusha-national-park',
];

const PRIORITY_PACKAGE_SLUGS = [
  '5-days-tarangire-serengeti-ngorongoro-lake-manyara-safari',
  '3-days-to-ngorongoro-crater-tarangire-lake-manyara-national-parks',
  'day-trip-to-tarangire-national-park',
  '4-days-to-serengeti-national-park-and-ngorongoro-crater',
  'day-trip-to-materuni-waterfalls-and-coffee-tour',
  'arusha-city-tour',
  '6-days-tarangire-serengeti-and-ngorongoro-crater-safari',
  'day-trip-to-lake-manyara-national-park',
  '4-days-kilimanjaro-trek-via-machame-route',
  '2-days-to-lake-manyara-national-park-ngorongoro-crater',
];

function pickBySlugs(list, slugs) {
  return slugs.map((slug) => list.find((item) => item.slug === slug)).filter(Boolean);
}

export function warmupHomeCarouselImages() {
  const destinations = pickBySlugs(liveDestinations, TOP_DESTINATION_SLUGS).slice(0, 4);
  const packages = pickHomePackages().slice(0, 3);
  const urls = [...destinations, ...packages].map((item) => item?.imageSrc).filter(Boolean);

  urls.forEach((href, i) => {
    if (i === 0) {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = href;
      document.head.append(link);
      return;
    }
    const img = new Image();
    img.decoding = 'async';
    img.src = href;
  });
}

function pickHomePackages() {
  const picked = pickBySlugs(liveSafariPackages, PRIORITY_PACKAGE_SLUGS);
  const used = new Set(picked.map((p) => p.slug));
  if (picked.length < HOME_PACKAGE_COUNT) {
    const rest = liveSafariPackages.filter((p) => !used.has(p.slug));
    for (const pkg of rest) {
      if (picked.length >= HOME_PACKAGE_COUNT) break;
      picked.push(pkg);
      used.add(pkg.slug);
    }
  }
  return picked.slice(0, HOME_PACKAGE_COUNT);
}

function wrapCarouselSlide(html) {
  return `<div class="home-top-carousel__slide" role="listitem">${html}</div>`;
}

export function mountCarousel(root, slidesHtml, modifierClass = '') {
  if (!root || !slidesHtml) return;
  const slideCount = (slidesHtml.match(/home-top-carousel__slide/g) || []).length;
  const preserved = [...root.classList].filter(
    (c) => c !== 'home-top-carousel' && !c.startsWith('home-top-carousel--'),
  );
  const next = ['home-top-carousel', modifierClass, ...preserved].join(' ').trim();
  root.className = next.replace(/\s+/g, ' ').trim();
  root.dataset.slideCount = String(slideCount);
  root.innerHTML = `
    <div class="home-top-carousel__shell">
      <button type="button" class="home-top-carousel__nav home-top-carousel__nav--prev" aria-label="Previous cards">
        <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
      </button>
      <div class="home-top-carousel__viewport">
        <div class="home-top-carousel__track" role="list">${slidesHtml}</div>
      </div>
      <button type="button" class="home-top-carousel__nav home-top-carousel__nav--next" aria-label="Next cards">
        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
      </button>
    </div>
    <div class="home-top-carousel__status">
      <div class="home-top-carousel__dots" role="tablist" aria-label="Carousel slides"></div>
    </div>`;
}

function visibleSlideCount(viewport) {
  const w = viewport.clientWidth;
  if (w < 480) return 1;
  if (w < SCROLL_BREAKPOINT_PX) return 2;
  return 3;
}

function usesNativeScroll(viewport) {
  return viewport.clientWidth < SCROLL_BREAKPOINT_PX;
}

export function initPeriodicCarousel(carouselRoot) {
  const viewport = carouselRoot.querySelector('.home-top-carousel__viewport');
  const track = carouselRoot.querySelector('.home-top-carousel__track');
  const dotsRoot = carouselRoot.querySelector('.home-top-carousel__dots');
  const prevBtn = carouselRoot.querySelector('.home-top-carousel__nav--prev');
  const nextBtn = carouselRoot.querySelector('.home-top-carousel__nav--next');
  if (!viewport || !track) return;

  const slides = [...track.children];
  if (slides.length <= 1) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let index = 0;
  let scrollSyncRaf = 0;
  let resumeAfterManualMs = 0;

  const maxIndex = () => {
    const visible = visibleSlideCount(viewport);
    return Math.max(0, slides.length - visible);
  };

  const stepSize = () => {
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const slideWidth = slides[0].getBoundingClientRect().width;
    return slideWidth + gap;
  };

  const syncIndexFromScroll = () => {
    if (!usesNativeScroll(viewport)) return;
    const step = stepSize();
    if (step <= 0) return;
    const cap = maxIndex();
    const next = Math.min(cap, Math.max(0, Math.round(viewport.scrollLeft / step)));
    if (next !== index) {
      index = next;
      syncDots();
    }
  };

  const renderDots = () => {
    if (!dotsRoot) return;
    const cap = maxIndex() + 1;
    const buttons = [...dotsRoot.querySelectorAll('[data-dot-index]')];
    if (buttons.length !== cap) {
      dotsRoot.innerHTML = Array.from({ length: cap }, (_, i) => {
        const active = i === index ? ' is-active' : '';
        return `<button type="button" class="home-top-carousel__dot${active}" role="tab" aria-selected="${i === index ? 'true' : 'false'}" aria-label="Show slide ${i + 1} of ${cap}" data-dot-index="${i}"></button>`;
      }).join('');
      dotsRoot.querySelectorAll('[data-dot-index]').forEach((btn) => {
        btn.addEventListener('click', () => {
          index = Number(btn.getAttribute('data-dot-index')) || 0;
          apply();
          syncDots();
          resume();
        });
      });
      return;
    }
    syncDots();
  };

  const syncDots = () => {
    if (!dotsRoot) return;
    dotsRoot.querySelectorAll('[data-dot-index]').forEach((btn) => {
      const i = Number(btn.getAttribute('data-dot-index')) || 0;
      const active = i === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  };

  const apply = () => {
    const step = stepSize();
    const native = usesNativeScroll(viewport);
    carouselRoot.classList.toggle('home-top-carousel--scroll', native);
    carouselRoot.classList.add('home-top-carousel--live');
    carouselRoot.dataset.carouselIndex = String(index);

    if (native) {
      track.style.transform = 'none';
      if (Math.abs(viewport.scrollLeft - index * step) > 2) {
        viewport.scrollTo({
          left: index * step,
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
      return;
    }

    track.style.transform = `translate3d(${-index * step}px, 0, 0)`;
  };

  const advance = (delta = 1) => {
    const cap = maxIndex();
    if (delta > 0) {
      index = index >= cap ? 0 : index + 1;
    } else {
      index = index <= 0 ? cap : index - 1;
    }
    apply();
    renderDots();
  };

  let stopVisibleTimer = () => {};

  const pause = () => {
    stopVisibleTimer();
  };

  const resume = () => {
    if (reducedMotion) return;
    pause();
    stopVisibleTimer();
    stopVisibleTimer = bindVisibleInterval(carouselRoot, () => advance(1), CAROUSEL_INTERVAL_MS);
  };

  const onResize = () => {
    if (usesNativeScroll(viewport)) {
      syncIndexFromScroll();
    }
    const cap = maxIndex();
    if (index > cap) index = 0;
    apply();
    renderDots();
  };

  const pauseForManual = () => {
    pause();
    resumeAfterManualMs = Date.now() + 4500;
  };

  const maybeResumeAfterManual = () => {
    window.setTimeout(() => {
      if (Date.now() >= resumeAfterManualMs) resume();
    }, 500);
  };

  apply();
  renderDots();
  resume();

  prevBtn?.addEventListener('click', () => {
    advance(-1);
    resume();
  });
  nextBtn?.addEventListener('click', () => {
    advance(1);
    resume();
  });

  viewport.addEventListener(
    'scroll',
    () => {
      if (!usesNativeScroll(viewport)) return;
      cancelAnimationFrame(scrollSyncRaf);
      scrollSyncRaf = requestAnimationFrame(syncIndexFromScroll);
    },
    { passive: true },
  );

  viewport.addEventListener('touchstart', pauseForManual, { passive: true });
  viewport.addEventListener('touchend', maybeResumeAfterManual, { passive: true });
  viewport.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') pauseForManual();
  });

  carouselRoot.addEventListener('mouseenter', pause);
  carouselRoot.addEventListener('mouseleave', resume);
  carouselRoot.addEventListener('focusin', pause);
  carouselRoot.addEventListener('focusout', (event) => {
    if (!carouselRoot.contains(event.relatedTarget)) resume();
  });

  window.addEventListener('resize', onResize, { passive: true });
}

export function initHomeTopPicks() {
  const destMount = document.querySelector('[data-home-top-destinations]');
  const pkgMount = document.querySelector('[data-home-top-packages]');
  if (!destMount && !pkgMount) return;

  const destinations = pickBySlugs(liveDestinations, TOP_DESTINATION_SLUGS);
  const packages = pickHomePackages();

  if (destMount && destinations.length) {
    const slides = destinations
      .map((d, i) => wrapCarouselSlide(renderDestinationCard(d, { compact: true, index: i, reveal: false })))
      .join('');
    mountCarousel(destMount, slides, 'home-top-carousel--dest');
    initPeriodicCarousel(destMount);
  }

  if (pkgMount && packages.length) {
    const slides = packages
      .map((p, i) => wrapCarouselSlide(renderSafariPackageCard(p, { index: i, reveal: false })))
      .join('');
    mountCarousel(pkgMount, slides, 'home-top-carousel--packages');
    initPeriodicCarousel(pkgMount);
  }
}