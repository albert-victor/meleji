/** Static path (public/) so the boot script can decode before the JS bundle loads. */
export const SITE_ENTRY_LOGO_SRC = '/brand/meleji-entry-logo.png';

/**
 * Resolve when the entry logo can be shown (on load, not after full decode – decode is slow on mobile).
 * @param {HTMLImageElement | null | undefined} img
 */
export function whenSiteEntryLogoReady(img) {
  return new Promise((resolve) => {
    if (!img) {
      resolve();
      return;
    }

    const finish = () => {
      img.classList.add('is-ready');
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
      resolve();
    };

    if (img.complete && img.naturalWidth > 0) {
      finish();
      return;
    }

    img.addEventListener('load', finish, { once: true });
    img.addEventListener('error', finish, { once: true });

    if (!img.getAttribute('src')) {
      img.src = SITE_ENTRY_LOGO_SRC;
    }
  });
}