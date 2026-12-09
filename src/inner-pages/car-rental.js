import { renderBreadcrumb } from '../components/breadcrumb.js';
import { renderButton } from '../components/button.js';
import { renderCtaBand } from '../components/cta-band.js';
import { renderRentalVehicleCard, renderCardGrid } from '../components/cards/index.js';
import { buildBookingHref } from '../utils/booking-routes.js';
import { CUSTOM_RENTAL_ID } from '../data/published/car-rental-fleet.js';
import { renderDetailEditorialHero, collageImagesFromEntity } from '../components/detail-hero.js';
import { CAR_RENTAL_GALLERY } from '../data/car-rental-gallery.js';
import { allRentalFleet } from '../data/published/car-rental-fleet.js';
import landCruiserHero from '../assets/images/car rental/toyota land cruiser.jpg';
import { mountInner, renderGallery } from './shared.js';

export function renderCarRentalOverview() {
  const heroImages = collageImagesFromEntity({
    gallery: allRentalFleet.slice(0, 3).map((vehicle) => ({ src: vehicle.imageSrc, alt: vehicle.imageAlt })),
    imageSrc: landCruiserHero,
    imageAlt: 'Toyota Land Cruiser from the Meleji rental fleet',
  });

  mountInner(`
    <div class="inner-page inner-page--car-rental">
      ${renderBreadcrumb([
        { label: 'Home', href: '/' },
        { label: 'Car rental' },
      ])}
      ${renderDetailEditorialHero({
        eyebrow: 'Meleji transport',
        title: 'Car rental',
        lead: 'From a bicycle round town to a Land Cruiser for the parks, hired by the day with the Meleji team, self-drive or with a driver.',
        images: heroImages,
        actions: [
          { label: 'View fleet', href: '#rental-fleet' },
          { label: 'Contact the house', href: '/pages/contact/', variant: 'secondary', slide: false },
        ],
      })}
      <section class="inner-section container car-rental-intro" aria-labelledby="rental-intro-title">
        <div class="car-rental-intro__copy" data-reveal>
          <h2 class="car-rental-intro__title" id="rental-intro-title">Simple daily hire from Meleji House</h2>
          <p class="car-rental-intro__lead">
            Choose a set of wheels below, send your dates, and we confirm on WhatsApp. Self-drive is available on many cars;
            for vans, airport runs, or safari legs you can add a <strong>Meleji driver</strong> who knows the routes.
          </p>
          <p class="car-rental-intro__follow">
            Rates on the cards are guide prices in USD per day; we tailor quotes for larger groups and longer trips.
            <a class="text-link car-rental-intro__driver-link" href="${buildBookingHref({ driver: 'with-driver' })}">Hire a driver with us</a>
            <span aria-hidden="true">·</span>
            <a class="text-link" href="/pages/contact/">Questions? Contact the house</a>
          </p>
        </div>
      </section>
      <section class="inner-section container car-rental-section" id="rental-fleet" aria-labelledby="rental-fleet-title">
        <div class="section-head car-rental-section__head">
          <h2 id="rental-fleet-title">Our rental fleet</h2>
          <p class="section-head__desc">Daily hire from the house. Choose a unit and message the team to confirm dates.</p>
        </div>
        ${renderCardGrid(allRentalFleet, renderRentalVehicleCard, {
          columns: 3,
          className: 'card-grid--rental',
          ariaLabel: 'Rental fleet',
        })}
        <aside class="car-rental-custom-cta" data-reveal aria-labelledby="rental-custom-cta-title">
          <div class="car-rental-custom-cta__copy">
            <h3 class="car-rental-custom-cta__title" id="rental-custom-cta-title">Need a custom car?</h3>
            <p class="car-rental-custom-cta__text">Tell us the model, dates, and whether you need a driver, and we will confirm availability and a quote.</p>
          </div>
          <div class="car-rental-custom-cta__actions">
            ${renderButton({
              label: 'Request a custom vehicle',
              href: buildBookingHref({ rental: CUSTOM_RENTAL_ID }),
              variant: 'primary',
            })}
            <a class="text-link car-rental-custom-cta__link" href="/pages/contact/">Or contact the house <span aria-hidden="true">→</span></a>
          </div>
        </aside>
      </section>
      <section class="inner-section container car-rental-gallery" aria-labelledby="rental-gallery-title">
        <div class="section-head">
          <p class="editorial-eyebrow">On the road with Meleji</p>
          <h2 id="rental-gallery-title">Rental &amp; transfer moments</h2>
          <p class="section-head__desc">Recent pickups, safari departures, and guest road days from the Meleji archive.</p>
        </div>
        ${renderGallery(CAR_RENTAL_GALLERY, { featuredCount: 2, compact: true })}
      </section>
      ${renderCtaBand({
        title: 'Lock in your dates',
        text: 'Send your travel window and vehicle choice. The team replies on WhatsApp with availability and any driver add-ons.',
        primary: { label: 'Message on WhatsApp', href: 'https://wa.me/255756344075' },
        secondary: { label: 'Rental booking form', href: '/pages/booking/#bookingForm', slide: false },
      })}
    </div>`);
}