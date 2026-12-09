import { buildBookingHref } from '../utils/booking-routes.js';
import { initHeroStaySearchPickers } from '../scripts/hero-stay-picker.js';

function renderPickerChip(id, field, label, iconClass) {
  return `
    <input type="hidden" name="${field === 'guests' ? 'guests' : field}" id="${id}"${field !== 'guests' ? ' required' : ''} value="${field === 'guests' ? '2' : ''}" />
    <button type="button" class="home-hero-stay-search__chip" data-hero-picker="${field}" id="${id}-trigger" aria-haspopup="dialog" aria-expanded="false">
      <i class="${iconClass}" aria-hidden="true"></i>
      <span class="home-hero-stay-search__chip-text" data-hero-picker-display="${field}">${label}</span>
      <i class="fa-solid fa-chevron-down home-hero-stay-search__chip-chevron" aria-hidden="true"></i>
    </button>`;
}

function renderHeroStaySearchMarkup() {
  return `
    <form class="home-hero-stay-search" id="hero-stay-search-form" action="/pages/booking/" method="get" novalidate>
      <div class="home-hero-stay-search__fields">
        <div class="home-hero-stay-search__segment">
          ${renderPickerChip('hero-stay-arrival', 'arrival', 'Check-in', 'fa-solid fa-calendar-days')}
        </div>
        <span class="home-hero-stay-search__sep" aria-hidden="true"></span>
        <div class="home-hero-stay-search__segment">
          ${renderPickerChip('hero-stay-departure', 'departure', 'Check-out', 'fa-solid fa-calendar-days')}
        </div>
        <span class="home-hero-stay-search__sep" aria-hidden="true"></span>
        <div class="home-hero-stay-search__segment home-hero-stay-search__segment--guests">
          ${renderPickerChip('hero-stay-guests', 'guests', 'Guests', 'fa-regular fa-user')}
        </div>
      </div>
      <button type="submit" class="home-hero-stay-search__submit btn btn--round" aria-label="Check availability">
        <span class="btn__clip">
          <span class="btn__label">
            <span class="home-hero-stay-search__cta-long">Check availability</span>
            <span class="home-hero-stay-search__cta-short" aria-hidden="true">Check</span>
          </span>
          <span class="btn__circle" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>
        </span>
      </button>
      <p class="home-hero-stay-search__error" id="hero-stay-search-error" role="alert" hidden></p>
    </form>`;
}

/**
 * @param {HTMLElement | null} mount
 */
export function mountHeroStaySearch(mount) {
  if (!mount) return;
  mount.innerHTML = renderHeroStaySearchMarkup();

  const form = mount.querySelector('#hero-stay-search-form');
  if (!(form instanceof HTMLFormElement)) return;

  initHeroStaySearchPickers(form);

  const errorEl = mount.querySelector('#hero-stay-search-error');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const arrival = form.elements.namedItem('arrival');
    const departure = form.elements.namedItem('departure');
    const guests = form.elements.namedItem('guests');
    const arrivalVal = arrival instanceof HTMLInputElement ? arrival.value.trim() : '';
    const departureVal = departure instanceof HTMLInputElement ? departure.value.trim() : '';
    const guestsVal = guests instanceof HTMLInputElement ? guests.value.trim() : '2';

    let message = '';
    if (!arrivalVal || !departureVal) {
      message = 'Choose check-in and check-out dates to continue.';
    } else if (departureVal <= arrivalVal) {
      message = 'Check-out must be after check-in.';
    }

    if (message) {
      if (errorEl instanceof HTMLElement) {
        errorEl.textContent = message;
        errorEl.hidden = false;
      }
      const firstEmpty = !arrivalVal
        ? form.querySelector('#hero-stay-arrival-trigger')
        : form.querySelector('#hero-stay-departure-trigger');
      if (firstEmpty instanceof HTMLElement) firstEmpty.focus();
      return;
    }

    if (errorEl instanceof HTMLElement) errorEl.hidden = true;
    window.location.href = buildBookingHref({
      arrival: arrivalVal,
      departure: departureVal,
      guests: guestsVal || '2',
    });
  });
}