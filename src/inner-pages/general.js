import { renderBreadcrumb } from '../components/breadcrumb.js';
import { renderPageHero } from '../components/page-hero.js';
import { renderButton } from '../components/button.js';
import { escapeHtml } from '../utils/html.js';
import bookNowBg from '../assets/images/moments/book now page.jpg';
import { renderEnquiryForm } from '../components/enquiry-form.js';
import { renderGalleryCollagePage } from '../components/gallery-collage.js';
import { GALLERY_SECTIONS } from '../data/gallery-sections.js';
import { stayPrefillFromSearchParams } from '../data/booking-room-options.js';
import { getRentalVehicleById, rentalPrefillFromSearchParams } from '../data/booking-rental-options.js';
import { mountInner } from './shared.js';

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatBookingSummaryDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTH_SHORT[m - 1] ?? m} ${y}`;
}

/** Shown when visitor arrives from the homepage stay search (static site: enquiry, not live inventory). */
function renderStayDatesSummary(params, isStayBooking) {
  if (!isStayBooking) return '';
  const arrival = params.get('arrival');
  const departure = params.get('departure');
  if (!arrival || !departure) return '';
  const guests = params.get('guests') || '2';
  const guestLabel = guests === '1' ? '1 guest' : `${guests} guests`;
  return `
    <aside class="booking-search-summary" aria-labelledby="booking-search-summary-title">
      <p class="booking-search-summary__eyebrow" id="booking-search-summary-title">From your availability check</p>
      <p class="booking-search-summary__dates">
        <time datetime="${arrival}">${formatBookingSummaryDate(arrival)}</time>
        <span aria-hidden="true">→</span>
        <time datetime="${departure}">${formatBookingSummaryDate(departure)}</time>
        <span class="booking-search-summary__dot" aria-hidden="true">·</span>
        <span>${guestLabel}</span>
      </p>
      <p class="booking-search-summary__note">Choose a room type and send your details. We confirm availability and the final total by email or WhatsApp. There is no instant online reservation on this site.</p>
    </aside>`;
}

export function renderGalleryPage() {
  mountInner(`
    <div class="inner-page inner-page--gallery">
      ${renderBreadcrumb([
        { label: 'Home', href: '/' },
        { label: 'Gallery' },
      ])}
      ${renderPageHero({
        imageKey: 'gallery',
        eyebrow: 'Look around',
        title: 'Gallery',
        lead: 'Homestay rooms, cultural visits, foundation life, local experiences, and safari landscapes – each band uses unique photos from the Meleji archive.',
      })}
      ${renderGalleryCollagePage(GALLERY_SECTIONS)}
      <section class="inner-section container">
        <p class="text-muted">Ready to plan a stay? ${renderButton({ label: 'Book your stay', href: '/pages/booking/', slide: false })}</p>
      </section>
    </div>`);
}

export function renderBooking() {
  const params = new URLSearchParams(window.location.search);
  const experienceSlug = params.get('experience') ?? '';
  const rentalId = params.get('rental') ?? '';
  const isRental = Boolean(
    (rentalId && getRentalVehicleById(rentalId)) || params.get('driver') === 'with-driver',
  );
  const isExperience = Boolean(experienceSlug);
  const isStayBooking = !isRental && !isExperience;
  const title = isRental
    ? 'Book a rental vehicle'
    : isExperience
      ? 'Book an experience'
      : 'Book your stay';

  const prefill = isRental
    ? rentalPrefillFromSearchParams(params)
    : stayPrefillFromSearchParams(params);

  const bookingForm = isRental
    ? renderEnquiryForm({
        id: 'booking-rental-form',
        topic: 'booking',
        heading: title,
        bookingMode: 'rental',
        bookingLayout: true,
        minimal: true,
        formClass: 'enquiry-form--booking-card',
        prefill,
      })
    : isExperience
      ? renderEnquiryForm({
          id: 'booking-experience-form',
          topic: 'booking',
          heading: title,
          bookingMode: experienceSlug === 'coffee' ? 'coffee' : experienceSlug === 'swahili-food' ? 'food' : 'experience',
          experienceSlug,
          bookingLayout: true,
          minimal: true,
          formClass: 'enquiry-form--booking-card',
          prefill,
        })
      : renderEnquiryForm({
          id: 'booking-stay-form',
          topic: 'booking',
          heading: title,
          bookingMode: 'stay',
          bookingLayout: true,
          minimal: true,
          formClass: 'enquiry-form--booking-card',
          prefill,
        });

  mountInner(`
    <div class="inner-page inner-page--booking" data-booking-glass>
      ${renderPageHero({
        variant: 'landscape',
        imageSrc: bookNowBg,
        imageAlt: 'Meleji Homestays – plan your stay or safari from Arusha',
        imageObjectPosition: 'center 42%',
        title,
        className: 'booking-page-hero',
        scrollCue: false,
      })}
      <section class="contact-enquiry contact-enquiry--page booking-page__enquiry" aria-label="${escapeHtml(title)} enquiry">
        <div class="container contact-enquiry__layout">
          <div class="contact-enquiry__stage booking-page__form" id="bookingForm">
            ${renderStayDatesSummary(params, isStayBooking)}
            ${bookingForm}
          </div>
          <p class="booking-page__alt text-muted text-small" data-reveal>Prefer the full contact hub? ${renderButton({ label: 'Contact us', href: isRental ? '/pages/contact/?intent=message' : '/pages/contact/?intent=stay', variant: 'secondary', slide: false })}</p>
        </div>
      </section>
    </div>`);

  const shouldScrollToForm =
    params.get('room') ||
    params.get('rental') ||
    (isStayBooking && params.get('arrival') && params.get('departure'));
  if (shouldScrollToForm) {
    requestAnimationFrame(() => {
      document.getElementById('bookingForm')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}
