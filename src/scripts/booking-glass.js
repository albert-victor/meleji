/** Booking enquiry – hero + form entrance after mount. */
export function initBookingGlassPage() {
  const page = document.querySelector('.inner-page--booking');
  if (!page) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) {
    page.classList.add('is-booking-ready');
    return;
  }

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      page.classList.add('is-booking-ready');
    });
  });
}