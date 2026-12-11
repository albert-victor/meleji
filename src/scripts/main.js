import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
import '@fortawesome/fontawesome-free/css/solid.min.css';
import '@fortawesome/fontawesome-free/css/brands.min.css';
import '../styles/main.css';
import { mountSiteChrome } from '../components/site-chrome.js';
import { renderFooter } from '../components/footer.js';
import { initNavigation } from './navigation.js';
import { dismissSiteEntryAfterBoot, initSiteEntryNav, showSiteEntryIfNeeded } from './site-entry.js';
import {
  observeRevealTargets,
  refreshRevealsAfterSiteEntry,
  flushVisibleReveals,
} from './reveal-observer.js';

initSiteEntryNav();

function runWhenDomReady(fn) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fn, { once: true });
  } else {
    fn();
  }
}

runWhenDomReady(() => {
  window.__melejiMainBooted = true;
  try {
    sessionStorage.removeItem('meleji:boot-retry');
  } catch {
    /* ignore */
  }
  let bootPromise = Promise.resolve();
  const navEntry = performance.getEntriesByType?.('navigation')?.[0];
  const isBackForward = navEntry?.type === 'back_forward';

  try {
    if (!isBackForward && !window.location.hash) {
      window.scrollTo(0, 0);
    }
    showSiteEntryIfNeeded();

    const skip = document.querySelector('.skip-link');
  if (skip && document.activeElement === skip && !skip.matches(':focus-visible')) {
    skip.blur();
  }

  const bootTasks = [];

  if (document.body.dataset.chrome !== 'off') {
    const isHome = document.body.classList.contains('page--home');
    const attr = document.body.dataset.footer || 'compact';
    const footerVariant = isHome ? 'home' : attr === 'full' ? 'main' : 'compact';
    mountSiteChrome({ footer: footerVariant });
  }

  initNavigation();

  if (
    document.body.dataset.chrome !== 'off' &&
    !document.body.classList.contains('page--loading-preview') &&
    !document.body.classList.contains('page--entry-exit-preview') &&
    !document.body.classList.contains('page--whatsapp-widget-demo')
  ) {
    import('./whatsapp-widget.js').then((module) => module.initWhatsAppWidget());
  }

  const compactPreview = document.querySelector('[data-footer-compact-preview]');
  if (compactPreview) {
    compactPreview.innerHTML = renderFooter('compact');
  }

  if (document.body.classList.contains('page--home')) {
    bootTasks.push(import('./home.js').then((module) => module.initHome()));
  }

  if (document.body.classList.contains('page--cards-journey-demo')) {
    bootTasks.push(import('./cards-journey-demo.js').then((module) => module.initCardsJourneyDemo()));
  }

  if (document.body.classList.contains('page--whatsapp-widget-demo')) {
    bootTasks.push(import('./whatsapp-widget-demo.js').then((module) => module.initWhatsAppWidgetDemo()));
  }

  if (document.body.classList.contains('page--card-style-preview')) {
    bootTasks.push(import('./card-style-preview.js').then((module) => module.initCardStylePreview()));
  }

  if (document.body.classList.contains('page--loading-preview')) {
    bootTasks.push(import('./loading-preview.js').then((module) => module.initLoadingPreview()));
  }

  if (document.body.classList.contains('page--entry-exit-preview')) {
    bootTasks.push(import('./entry-exit-preview.js').then((module) => module.initEntryExitPreview()));
  }

  if (document.body.classList.contains('page--scroll-demo') && document.body.dataset.scrollVariant) {
    bootTasks.push(import('./scroll-demo.js').then((module) => module.initScrollDemo()));
  }

  if (document.body.dataset.page) {
    bootTasks.push(
      import('../inner-pages/mount.js')
        .then(async (module) => {
          module.mountInnerPage();
          const { insertContextualVisitCta } = await import('../inner-pages/insert-visit-cta.js');
          insertContextualVisitCta();
        })
        .catch((err) => {
          console.error('[main] Inner page module failed to load', err);
          const root = document.querySelector('[data-inner-mount]');
          if (root && !root.innerHTML.trim()) {
            root.innerHTML = `
            <p class="inner-section container text-muted" role="status">
              This page could not load. Please refresh or return to the
              <a href="/">home page</a>.
            </p>`;
          }
        }),
    );
  }

    bootPromise = Promise.all(bootTasks).catch((err) => {
      console.error('[main] Page boot failed', err);
    });
  } catch (err) {
    console.error('[main] Boot setup failed', err);
  }

  dismissSiteEntryAfterBoot(bootPromise)
    .catch((err) => {
      console.error('[main] Site entry dismiss failed', err);
    })
    .then(() => {
      const heroRoot = document.querySelector('[data-hero-root]');
      if (heroRoot) {
        heroRoot.classList.add('is-hero-ready');
      }

      document.body.classList.add('is-page-ready');

      if (isBackForward) {
        try {
          const scrollKey = `meleji:scroll:${window.location.pathname}${window.location.search}`;
          const saved = Number(sessionStorage.getItem(scrollKey));
          if (saved > 0 && window.scrollY < 10) {
            window.scrollTo(0, saved);
          }
        } catch {
          /* ignore */
        }
      } else if (!window.location.hash && window.scrollY === 0) {
        window.scrollTo(0, 0);
      }

      const inner = document.querySelector('[data-inner-mount]') || document;
      observeRevealTargets(document);
      observeRevealTargets(inner);
      refreshRevealsAfterSiteEntry(document);
      flushVisibleReveals(document);
      flushVisibleReveals(inner);

      requestAnimationFrame(() => {
        refreshRevealsAfterSiteEntry(document);
        flushVisibleReveals(document);
      });
    });
});