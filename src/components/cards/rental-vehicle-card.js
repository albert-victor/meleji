import { escapeHtml } from '../../utils/html.js';
import { buildBookingHref } from '../../utils/booking-routes.js';
import { scrollRevealAttrs } from '../../utils/reveal-attrs.js';
import { renderButton } from '../button.js';
import { CARD_PHOTO_SHADE } from './shared.js';

const CATEGORY_LABEL = {
  bicycle: 'Bicycle',
  motorcycle: 'Motorcycle',
  car: 'Car',
  van: 'Van',
  suv: 'SUV / 4×4',
};

/**
 * @param {import('../../data/published/car-rental-fleet.js').RentalVehicle} vehicle
 * @param {{ className?: string; index?: number; reveal?: boolean }} [options]
 */
export function renderRentalVehicleCard(vehicle, options = {}) {
  const extra = options.className ? ` ${options.className}` : '';
  const category = CATEGORY_LABEL[vehicle.category] ?? 'Vehicle';
  const bookHref = buildBookingHref({ rental: vehicle.id });
  const onRequest = Boolean(vehicle.priceOnRequest);

  const traits = vehicle.traits
    .slice(0, 3)
    .map((line) => `<li>${escapeHtml(line)}</li>`)
    .join('');

  const priceMarkup = onRequest
    ? `<p class="m-card__rental-price m-card__rental-price--por" aria-label="Price on request">
        <span class="m-card__rental-price-value" aria-hidden="true">$</span>
        <span class="m-card__rental-price-on-request">on request</span>
      </p>`
    : `<p class="m-card__rental-price">
        <span class="m-card__rental-price-value">$${vehicle.pricePerDayUsd}</span>
        <span class="m-card__rental-price-unit"> / day</span>
      </p>`;

  return `
    <article class="m-card m-card--rental m-card--static${extra}" ${scrollRevealAttrs(options)}>
      <div class="m-card__media m-card__media--rental meleji-card-photo">
        <img
          src="${escapeHtml(vehicle.imageSrc)}"
          alt="${escapeHtml(vehicle.imageAlt)}"
          loading="lazy"
          decoding="async"
          width="480"
          height="300"
        />
        ${CARD_PHOTO_SHADE}
        <span class="m-card__pill m-card__pill--on-photo">${escapeHtml(category)}</span>
      </div>
      <div class="m-card__body m-card__body--rental">
        <div class="m-card__head">
          <h3 class="m-card__title">${escapeHtml(vehicle.name)}</h3>
          <p class="m-card__rental-meta">
            <span class="m-card__rental-capacity">${escapeHtml(vehicle.capacity)}</span>
          </p>
        </div>
        <ul class="m-card__bullets m-card__bullets--rental">${traits}</ul>
        <div class="m-card__rental-foot">
          ${priceMarkup}
          <div class="m-card__actions m-card__actions--compact">
            ${renderButton({
              label: 'Book now',
              href: bookHref,
              variant: 'primary',
              size: 'sm',
            })}
          </div>
        </div>
      </div>
    </article>`;
}