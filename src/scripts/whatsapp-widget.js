const LANDING_SELECTORS = [
  '.home-hero',
  '[data-hero-root]',
  '.story-scene',
  '.page-hero--cinematic',
  '.page-hero--landscape',
  '.foundation-landing-hero',
  '.visit-cta',
];

const FOOTER_SELECTORS = ['.site-footer'];
const PANEL_CLOSE_MS = 300;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function boxesOverlap(a, b) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

/**
 * @param {HTMLElement} root
 */
function getWidgetHitBox(root) {
  const panelOpen = root.classList.contains('is-open');
  const rect = root.getBoundingClientRect();
  const pad = 8;
  if (panelOpen) {
    return {
      left: rect.left - pad,
      top: rect.top - pad,
      right: rect.right + pad,
      bottom: rect.bottom + pad,
    };
  }
  const launcher = root.querySelector('.wa-widget__launcher');
  if (!launcher) return rect;
  const r = launcher.getBoundingClientRect();
  return {
    left: r.left - pad,
    top: r.top - pad,
    right: r.right + pad,
    bottom: r.bottom + pad,
  };
}

/**
 * @param {HTMLElement} root
 */
function refreshWidgetVisibility(root) {
  if (document.body.classList.contains('is-menu-open')) {
    root.classList.add('is-concealed');
    return;
  }

  const widgetBox = getWidgetHitBox(root);
  const zones = [...document.querySelectorAll([...LANDING_SELECTORS, ...FOOTER_SELECTORS].join(','))];

  let conceal = false;
  for (const zone of zones) {
    const zr = zone.getBoundingClientRect();
    if (zr.bottom <= 0 || zr.top >= window.innerHeight) continue;
    if (boxesOverlap(widgetBox, zr)) {
      conceal = true;
      break;
    }
  }

  if (conceal && root.classList.contains('is-open')) {
    setPanelOpen(root, false);
  }

  root.classList.toggle('is-concealed', conceal);
}

/**
 * @param {HTMLElement} root
 */
function replayChatMotion(root) {
  root.classList.remove('is-chat-play');
  void root.offsetWidth;
  root.classList.add('is-chat-play');
}

/**
 * @param {HTMLElement} root
 * @param {boolean} open
 */
function setPanelOpen(root, open) {
  const panel = root.querySelector('[data-wa-panel]');
  const toggle = root.querySelector('[data-wa-toggle]');
  if (!panel || !toggle) return;

  if (!open) {
    if (!root.classList.contains('is-open') && panel.hidden) return;

    root.classList.remove('is-open', 'is-chat-play');
    root.classList.add('is-closing');
    toggle.setAttribute('aria-expanded', 'false');

    const finishClose = () => {
      root.classList.remove('is-closing');
      panel.hidden = true;
      toggle.focus({ preventScroll: true });
      refreshWidgetVisibility(root);
    };

    if (prefersReducedMotion()) {
      finishClose();
      return;
    }

    window.setTimeout(finishClose, PANEL_CLOSE_MS);
    return;
  }

  root.classList.remove('is-closing');
  panel.hidden = false;
  toggle.setAttribute('aria-expanded', 'true');
  root.classList.add('is-open');

  if (prefersReducedMotion()) {
    root.classList.add('is-chat-play');
  } else {
    replayChatMotion(root);
  }

  requestAnimationFrame(() => {
    const closeBtn = root.querySelector('[data-wa-close]');
    closeBtn?.focus();
  });

  refreshWidgetVisibility(root);
}

export function initWhatsAppWidget() {
  const existing = document.querySelector('[data-wa-widget]');
  if (existing) return;

  import('../components/whatsapp-widget.js')
    .then(({ renderWhatsAppWidget }) => {
      const mount = document.createElement('div');
      mount.innerHTML = renderWhatsAppWidget();
      const root = mount.firstElementChild;
      if (!(root instanceof HTMLElement)) return;

      document.body.append(root);

      const toggle = root.querySelector('[data-wa-toggle]');
      const closeBtn = root.querySelector('[data-wa-close]');

      toggle?.addEventListener('click', () => {
        const open = !root.classList.contains('is-open');
        setPanelOpen(root, open);
      });

      closeBtn?.addEventListener('click', () => setPanelOpen(root, false));

      document.addEventListener('pointerdown', (event) => {
        if (!root.classList.contains('is-open')) return;
        if (!(event.target instanceof Node)) return;
        if (root.contains(event.target)) return;
        setPanelOpen(root, false);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && root.classList.contains('is-open')) {
          event.preventDefault();
          setPanelOpen(root, false);
        }
      });

      let layoutTicking = false;
      const onLayout = () => refreshWidgetVisibility(root);
      const onLayoutThrottled = () => {
        if (layoutTicking) return;
        layoutTicking = true;
        requestAnimationFrame(() => {
          layoutTicking = false;
          onLayout();
        });
      };
      window.addEventListener('scroll', onLayoutThrottled, { passive: true });
      window.addEventListener('resize', onLayoutThrottled, { passive: true });

      const observer = new MutationObserver(onLayout);
      observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

      onLayout();
      root.removeAttribute('hidden');
    })
    .catch((err) => {
      console.error('[whatsapp-widget] Failed to load', err);
    });
}