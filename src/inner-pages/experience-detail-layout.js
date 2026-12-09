import { renderDetailEditorialHero, collageImagesFromEntity } from '../components/detail-hero.js';
import { renderEnquiryRedirectPanel } from '../components/enquiry-redirect.js';
import { buildContactHref } from '../utils/contact-routes.js';
import { renderEditorialSplit } from '../components/editorial-split.js';
import { renderExperienceCard, renderCardGrid } from '../components/cards/index.js';
import { publishedExperiences } from '../data/published/experiences.js';
import {
  COFFEE_JOURNEY_STEPS,
  CULTURE_DETAIL,
  FOOD_DISH_NOTES,
  FOOD_EXPERIENCE_IMAGES,
  FOOD_PRICING_NOTES,
  NATURE_DETAIL,
} from '../data/experience-detail-content.js';
import { COFFEE_PAGE_GALLERY, COFFEE_TOUR_HERO } from '../data/coffee-tour-images.js';
import {
  MAASAI_CULTURE_GALLERY,
  MAASAI_CULTURE_GALLERY_LEAD,
  MAASAI_CULTURE_HIGHLIGHTS,
  MAASAI_CULTURE_HERO_PHOTO,
  MAASAI_CULTURE_IMAGE_POSITION,
  MAASAI_CULTURE_INTRO,
  MAASAI_CULTURE_SAFARI_NOTE,
  MAASAI_CULTURE_SPLIT_IMAGE_POSITION,
} from '../data/maasai-cultural-content.js';
import { MAASAI_TOUR_PHOTOS } from '../data/maasai-tour-images.js';
import { renderExperiencePricingList } from '../components/experience-pricing.js';
import { escapeHtml } from '../utils/html.js';
import { renderAmenityList, renderGallery } from './shared.js';

function renderCoffeeJourney() {
  return `
    <section class="inner-section container inner-section--coffee-journey" aria-labelledby="coffee-journey">
      <div class="detail-section__head detail-section__head--stack" data-reveal>
        <p class="editorial-split__eyebrow">Guided tour</p>
        <h2 class="detail-section__title detail-section__title--sm" id="coffee-journey">From plant to cup</h2>
        <p class="detail-section__lead text-muted text-small">Seven prepared rooms on one route. You are the guest. Your Meleji guide leads each stage.</p>
      </div>
      <ol class="experience-journey experience-journey--coffee" data-reveal>
        ${COFFEE_JOURNEY_STEPS.map(
          (step) => `
          <li class="coffee-journey__step">
            <div class="coffee-journey__meta">
              <span class="coffee-journey__index">${String(step.step).padStart(2, '0')}</span>
              <span class="coffee-journey__room">${escapeHtml(step.room)}</span>
            </div>
            <div class="coffee-journey__body">
              <h3 class="coffee-journey__title">${escapeHtml(step.title)}</h3>
              <p class="coffee-journey__text">${escapeHtml(step.body)}</p>
            </div>
          </li>`,
        ).join('')}
      </ol>
    </section>`;
}

function renderFoodCollage() {
  return `
    <div class="food-collage" data-reveal>
      ${FOOD_EXPERIENCE_IMAGES.map(
        (img) => `
        <figure class="food-collage__item">
          <img src="${img.src}" alt="${escapeHtml(img.alt)}" width="800" height="600" loading="lazy" decoding="async" />
        </figure>`,
      ).join('')}
    </div>`;
}

function renderDishGrid() {
  return `
    <h3 class="detail-section__title">What you might taste</h3>
    <div class="detail-highlight-grid" data-reveal>
      ${FOOD_DISH_NOTES.map(
        (dish) => `
        <article class="detail-highlight">
          <h3>${escapeHtml(dish.name)}</h3>
          <p class="text-muted text-small">${escapeHtml(dish.description)}</p>
        </article>`,
      ).join('')}
    </div>`;
}

function renderExperienceForm(experience) {
  return renderEnquiryRedirectPanel({
    heading: `Enquire – ${experience.title}`,
    intro: 'This prepares an email or WhatsApp message on the contact page. The team confirms menus, timing, and final totals.',
    intent: 'stay',
    context: { experience: experience.slug },
    buttonLabel: 'Send enquiry',
  });
}

/**
 * Shared split: details + USD guide pricing + enquiry.
 * @param {import('../data/types.js').ExperienceItem & { pricingTiers?: import('../components/experience-pricing.js').ExperiencePriceTier[] }} experience
 * @param {{ detailsTitle?: string }} [options]
 */
function renderExperienceDetailsSplit(experience, options = {}) {
  const title = options.detailsTitle ?? 'What is included';
  const tiers = experience.pricingTiers ?? [];
  return `
    <section class="inner-section container page-split" id="experience-booking">
      <div>
        <h2>${escapeHtml(title)}</h2>
        ${renderAmenityList(experience.inclusions ?? [])}
      </div>
      <aside class="info-panel page-split__aside">
        <p class="info-panel__label">Guide prices</p>
        ${renderExperiencePricingList(tiers)}
        ${renderExperienceForm(experience)}
      </aside>
    </section>`;
}

function renderRelatedExperiences(slug) {
  const related = publishedExperiences.filter((item) => item.slug !== slug).slice(0, 3);
  return `
    <section class="inner-section container related-strip" aria-labelledby="related-experiences">
      <h2 class="detail-section__title" id="related-experiences">You may also like</h2>
      ${renderCardGrid(related, renderExperienceCard, { columns: 3, ariaLabel: 'Related experiences' })}
    </section>`;
}

function renderCoffeePhotoShowcase() {
  return `
    <section class="inner-section container coffee-experience-gallery" aria-labelledby="coffee-photos">
      <h2 class="visually-hidden" id="coffee-photos">Coffee experience gallery</h2>
      ${renderGallery(COFFEE_PAGE_GALLERY, {
        featuredCount: 0,
        galleryClass: 'gallery-grid--dense gallery-grid--people-top',
      })}
    </section>`;
}

/**
 * @param {import('../data/types.js').ExperienceItem} experience
 */
export function renderCoffeeExperiencePage(experience) {
  const heroGallery = COFFEE_TOUR_HERO.map((src, index) => ({
    src,
    alt: index === 0 ? 'Homestay coffee tour with Meleji guide' : 'Coffee stage along the guest route',
  }));
  return `
    ${renderDetailEditorialHero({
      eyebrow: 'Homestay experience',
      title: experience.title,
      lead: experience.longDescription,
      images: collageImagesFromEntity({
        gallery: heroGallery,
        imageSrc: experience.imageSrc,
        imageAlt: experience.imageAlt,
      }),
      actions: [
        { label: 'Book coffee experience', href: buildContactHref({ intent: 'stay', experience: experience.slug }) },
        { label: 'Book your stay', href: '/pages/booking/', variant: 'secondary', slide: false },
      ],
    })}
    ${renderCoffeePhotoShowcase()}
    ${renderCoffeeJourney()}
    ${renderExperienceDetailsSplit(experience)}
    <section class="inner-section container">
      <p class="text-muted text-small">Materuni and other day-trip coffee tours are listed separately under safaris.</p>
    </section>
    ${renderRelatedExperiences(experience.slug)}`;
}

export function renderCultureExperiencePage(experience) {
  const detail = CULTURE_DETAIL;
  const galleryItems = MAASAI_CULTURE_GALLERY;

  return `
    ${renderDetailEditorialHero({
      eyebrow: 'Local life',
      title: experience.title,
      lead: experience.longDescription,
      imageObjectPosition: MAASAI_CULTURE_IMAGE_POSITION,
      images: collageImagesFromEntity({
        gallery: galleryItems,
        imageSrc: MAASAI_CULTURE_HERO_PHOTO.src,
        imageAlt: MAASAI_CULTURE_HERO_PHOTO.alt,
      }),
      actions: [
        { label: 'Plan a cultural day', href: buildContactHref({ intent: 'stay', experience: experience.slug }) },
        { label: 'Browse safaris', href: MAASAI_CULTURE_SAFARI_NOTE.href, variant: 'secondary', slide: false },
      ],
      className: 'detail-page-hero detail-page-hero--culture',
    })}
    <section class="inner-section container inner-section--band" aria-labelledby="culture-intro">
      <div class="detail-section__head detail-section__head--stack" data-reveal>
        <p class="editorial-split__eyebrow">${escapeHtml(MAASAI_CULTURE_INTRO.eyebrow)}</p>
        <h2 class="detail-section__title detail-section__title--sm" id="culture-intro">${escapeHtml(MAASAI_CULTURE_INTRO.title)}</h2>
      </div>
      <div class="foundation-story foundation-story--lead" data-reveal>
        ${MAASAI_CULTURE_INTRO.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      </div>
    </section>
    <section class="inner-section container" aria-labelledby="culture-highlights">
      <div class="detail-section__head" data-reveal>
        <h2 class="detail-section__title" id="culture-highlights">What guests often remember</h2>
        <p class="detail-section__lead text-muted">Each visit is host-led. Your guide helps you take part respectfully.</p>
      </div>
      <div class="detail-highlight-grid detail-highlight-grid--culture">
        ${MAASAI_CULTURE_HIGHLIGHTS.map(
          (item, index) => `
        <article class="detail-highlight" data-reveal style="--reveal-delay: ${index % 6}">
          <h3>${escapeHtml(item.title)}</h3>
          <p class="text-muted text-small">${escapeHtml(item.body)}</p>
        </article>`,
        ).join('')}
      </div>
    </section>
    <section class="inner-section container" aria-labelledby="culture-photos">
      <div class="detail-section__head" data-reveal>
        <h2 class="detail-section__title" id="culture-photos">On the ground</h2>
        <p class="detail-section__lead text-muted">${escapeHtml(MAASAI_CULTURE_GALLERY_LEAD)}</p>
      </div>
      ${renderGallery(galleryItems, { featuredCount: 2, compact: false })}
    </section>
    <section class="inner-section container">
      ${renderEditorialSplit({
        eyebrow: 'Safaris & culture',
        title: MAASAI_CULTURE_SAFARI_NOTE.title,
        body: MAASAI_CULTURE_SAFARI_NOTE.body,
        image: MAASAI_TOUR_PHOTOS[3] ?? { src: experience.landscapeSrc, alt: experience.imageAlt },
        imageObjectPosition: MAASAI_CULTURE_SPLIT_IMAGE_POSITION,
        reverse: false,
        className: 'editorial-split--culture-safari',
        action: { label: MAASAI_CULTURE_SAFARI_NOTE.cta, href: MAASAI_CULTURE_SAFARI_NOTE.href },
      })}
    </section>
    <section class="inner-section container detail-highlight-grid" aria-labelledby="culture-practical">
      <h2 class="detail-section__title visually-hidden" id="culture-practical">Practical notes</h2>
      ${detail.panels
        .map(
          (panel, index) => `
        <article class="detail-highlight" data-reveal style="--reveal-delay: ${index}">
          <h3>${escapeHtml(panel.title)}</h3>
          <p class="text-muted">${escapeHtml(panel.body)}</p>
        </article>`,
        )
        .join('')}
    </section>
    ${renderExperienceDetailsSplit({ ...experience, pricingTiers: detail.pricingTiers, inclusions: detail.details ?? experience.inclusions })}
    ${renderRelatedExperiences(experience.slug)}`;
}

export function renderFoodExperiencePage(experience) {
  return `
    ${renderDetailEditorialHero({
      eyebrow: 'Eat with hosts',
      title: experience.title,
      lead: experience.longDescription,
      images: collageImagesFromEntity({
        gallery: FOOD_EXPERIENCE_IMAGES,
        imageSrc: experience.imageSrc,
        imageAlt: experience.imageAlt,
      }),
      actions: [
        { label: 'Book a meal', href: buildContactHref({ intent: 'stay', experience: experience.slug }) },
        { label: 'All experiences', href: '/pages/experiences/', variant: 'secondary', slide: false },
      ],
    })}
    <section class="inner-section container foundation-section">
      ${renderFoodCollage()}
      <p class="foundation-gallery-note">Menus follow market availability. Hosts confirm dishes when you enquire.</p>
    </section>
    <section class="inner-section container inner-section--band">
      ${renderDishGrid()}
      <div class="foundation-story" data-reveal>
        ${renderAmenityList(FOOD_PRICING_NOTES)}
      </div>
    </section>
    ${renderExperienceDetailsSplit(experience, { detailsTitle: 'Booking notes' })}
    ${renderRelatedExperiences(experience.slug)}`;
}

function renderPanelExperiencePage(experience, detail) {
  return `
    ${renderDetailEditorialHero({
      eyebrow: 'Local life',
      title: experience.title,
      lead: experience.longDescription,
      images: collageImagesFromEntity({
        gallery: detail.images,
        imageSrc: experience.landscapeSrc ?? experience.imageSrc,
        imageAlt: experience.imageAlt,
      }),
      actions: [{ label: 'Send an enquiry', href: buildContactHref({ intent: 'stay', experience: experience.slug }) }],
    })}
    <section class="inner-section container detail-highlight-grid">
      ${detail.panels
        .map(
          (panel) => `
        <article class="detail-highlight" data-reveal>
          <h3>${escapeHtml(panel.title)}</h3>
          <p class="text-muted">${escapeHtml(panel.body)}</p>
        </article>`,
        )
        .join('')}
    </section>
    ${
      detail.images.length
        ? `<section class="inner-section container">${renderEditorialSplit({
            title: 'Host-led time',
            body: experience.longDescription,
            image: detail.images[0],
            reverse: true,
          })}</section>`
        : ''
    }
    ${renderExperienceDetailsSplit({ ...experience, pricingTiers: detail.pricingTiers, inclusions: detail.details ?? experience.inclusions })}
    ${renderRelatedExperiences(experience.slug)}`;
}

/**
 * @param {import('../data/types.js').ExperienceItem} experience
 */
export function renderRichExperienceDetail(experience) {
  if (experience.slug === 'coffee') return renderCoffeeExperiencePage(experience);
  if (experience.slug === 'swahili-food') return renderFoodExperiencePage(experience);
  if (experience.slug === 'culture') return renderCultureExperiencePage(experience);
  if (experience.slug === 'nature') return renderPanelExperiencePage(experience, NATURE_DETAIL);
  return '';
}
