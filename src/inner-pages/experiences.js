import { renderBreadcrumb } from '../components/breadcrumb.js';
import { renderCtaBand } from '../components/cta-band.js';
import { renderDetailEditorialHero, collageImagesFromEntity } from '../components/detail-hero.js';
import { renderExperienceCard, renderSafariActivityCard, renderCardGrid } from '../components/cards/index.js';
import { publishedExperiences } from '../data/published/experiences.js';
import { getSafariActivityBySlug } from '../data/published/lookup.js';
import { getExperienceBySlug } from '../data/published/lookup.js';
import expHero from '../assets/images/moments/in_the_Field.jpg';
import { mountInner } from './shared.js';
import { renderMissingContent } from './not-found.js';
import { renderRichExperienceDetail } from './experience-detail-layout.js';

export function renderExperiencesOverview() {
  mountInner(`
    <div class="inner-page">
      ${renderBreadcrumb([
        { label: 'Home', href: '/' },
        { label: 'Local experiences' },
      ])}
      ${renderDetailEditorialHero({
        eyebrow: 'Around the homestay',
        title: 'Local experiences',
        lead: 'Food, coffee, culture, and outdoor time – booked with the hosts and confirmed on WhatsApp.',
        images: collageImagesFromEntity({
          gallery: publishedExperiences.slice(0, 3).map((exp) => ({ src: exp.imageSrc, alt: exp.imageAlt })),
          imageSrc: expHero,
          imageAlt: 'Guests in the field near Meleji',
        }),
        actions: [
          { label: 'Book your stay', href: '/pages/booking/' },
          { label: 'Contact', href: '/pages/contact/', variant: 'secondary', slide: false },
        ],
      })}
      <section class="inner-section container">
        ${renderCardGrid(publishedExperiences, renderExperienceCard, {
          columns: 2,
          ariaLabel: 'Experiences',
        })}
      </section>
      <section class="inner-section container" aria-labelledby="cultural-day-trips-title">
        <div class="section-head">
          <h2 id="cultural-day-trips-title">Cultural day trips</h2>
          <p class="section-head__desc">Safari departures from Arusha with the same team – separate from homestay-only bookings.</p>
        </div>
        ${renderCardGrid(
          ['hadzabe-tours'].map((slug) => getSafariActivityBySlug(slug)).filter(Boolean),
          renderSafariActivityCard,
          { columns: 2, ariaLabel: 'Cultural day trips' },
        )}
      </section>
      ${renderCtaBand({
        title: 'Add experiences to a stay',
        text: 'Mention meals and activities when you send a booking enquiry.',
        primary: { label: 'Booking enquiry', href: '/pages/booking/' },
      })}
    </div>`);
}

export function renderExperienceDetail(slug) {
  const experience = getExperienceBySlug(slug);
  if (!experience) {
    renderMissingContent();
    return;
  }

  const pageClass =
    slug === 'culture' ? 'inner-page inner-page--culture' : slug === 'coffee' ? 'inner-page inner-page--coffee' : 'inner-page';

  mountInner(`
    <div class="${pageClass}">
      ${renderBreadcrumb([
        { label: 'Home', href: '/' },
        { label: 'Experiences', href: '/pages/experiences/' },
        { label: experience.title },
      ])}
      ${renderRichExperienceDetail(experience)}
    </div>`);
}

