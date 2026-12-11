(function () {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'auto';
  }

  var ENTRY_LOGO = '/brand/meleji-entry-logo.png';

  var navEntry = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  var navIntent = sessionStorage.getItem('meleji:nav') === '1';
  var isReload = navEntry && navEntry.type === 'reload';
  var isNavigate = navEntry && navEntry.type === 'navigate';
  var isBackForward = navEntry && navEntry.type === 'back_forward';
  var reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!isBackForward && !window.location.hash && (navIntent || isNavigate)) {
    window.scrollTo(0, 0);
  }

  if (!reducedMotion && !isBackForward && (navIntent || isReload || isNavigate)) {
    document.documentElement.classList.add('meleji-entry-pending');
    if (navIntent) sessionStorage.removeItem('meleji:nav');
  }

  if (isBackForward) {
    document.documentElement.classList.remove('meleji-entry-pending');
  }

  function whenLogoReady(img, done) {
    if (!img) {
      done();
      return;
    }
    var finish = function () {
      img.classList.add('is-ready');
      if (img.decode) {
        img.decode().catch(function () {});
      }
      done();
    };
    if (img.complete && img.naturalWidth > 0) {
      finish();
      return;
    }
    img.addEventListener(
      'load',
      function () {
        finish();
      },
      { once: true },
    );
    img.addEventListener(
      'error',
      function () {
        finish();
      },
      { once: true },
    );
    if (!img.getAttribute('src')) {
      img.src = ENTRY_LOGO;
    }
  }

  function stampEntryShown() {
    if (window.__melejiEntryShownAt == null) {
      window.__melejiEntryShownAt = performance.now();
    }
  }

  function activateEntryShell() {
    if (!document.documentElement.classList.contains('meleji-entry-pending')) return false;
    if (
      document.body &&
      (document.body.classList.contains('page--loading-preview') ||
        document.body.classList.contains('page--entry-exit-preview'))
    ) {
      document.documentElement.classList.remove('meleji-entry-pending');
      return true;
    }

    var el = document.getElementById('site-entry');
    if (!el) return false;

    el.hidden = false;
    el.removeAttribute('aria-hidden');
    el.classList.add('is-active');
    stampEntryShown();

    var img = el.querySelector('.site-entry__logo');
    if (img && !img.getAttribute('src')) {
      img.src = ENTRY_LOGO;
    }

    whenLogoReady(img, function () {
      el.classList.add('is-logo-ready');
    });

    return true;
  }

  function markInnerPending() {
    if (document.body && document.body.dataset.page) {
      document.documentElement.classList.add('meleji-inner-pending');
    }
    activateEntryShell();
  }

  if (activateEntryShell()) {
    markInnerPending();
  } else if (document.documentElement.classList.contains('meleji-entry-pending')) {
    var observer = new MutationObserver(function () {
      if (activateEntryShell()) {
        if (document.body) {
          if (document.body.dataset.page) {
            document.documentElement.classList.add('meleji-inner-pending');
          }
        }
        observer.disconnect();
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener(
      'DOMContentLoaded',
      function () {
        markInnerPending();
        observer.disconnect();
      },
      { once: true },
    );
  }

  /* Safety: only after DOM + delay, avoids unlocking before main module can run. */
  function scheduleBootSafetyFallback() {
    window.setTimeout(function () {
      if (window.__melejiBootReleased || window.__melejiMainBooted) return;
      if (!document.documentElement.classList.contains('meleji-entry-pending')) return;

      var retryKey = 'meleji:boot-retry';
      if (!sessionStorage.getItem(retryKey)) {
        sessionStorage.setItem(retryKey, '1');
        location.reload();
        return;
      }
      sessionStorage.removeItem(retryKey);

      var el = document.getElementById('site-entry');
      if (el) {
        el.classList.remove('is-active', 'is-leaving', 'is-logo-ready');
        el.hidden = true;
        el.setAttribute('aria-hidden', 'true');
      }
      document.documentElement.classList.remove(
        'meleji-entry-pending',
        'meleji-entry-active',
        'meleji-inner-pending',
      );
      if (document.body) document.body.classList.remove('is-site-entry');
      window.__melejiBootReleased = true;
    }, 15000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleBootSafetyFallback, { once: true });
  } else {
    scheduleBootSafetyFallback();
  }
})();