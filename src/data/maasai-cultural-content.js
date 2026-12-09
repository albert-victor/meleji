/**
 * Maasai & cultural visits – experience page copy (enquiry-led; no invented itineraries).
 */
import { MAASAI_TOUR_PHOTOS } from './maasai-tour-images.js';

/** Sitewide asset (`maasai tours.jpg`) – keep off the culture detail page. */
const MAASAI_CULTURE_PAGE_EXCLUDED_SRC = MAASAI_TOUR_PHOTOS[0].src;

/** Maasai-only frames for `/pages/experiences/culture/`. */
export const MAASAI_CULTURE_PAGE_PHOTOS = MAASAI_TOUR_PHOTOS.filter(
  (photo) => photo.src !== MAASAI_CULTURE_PAGE_EXCLUDED_SRC,
);

/** Landing hero – hosts in traditional dress (maasai3). */
export const MAASAI_CULTURE_HERO_PHOTO = MAASAI_TOUR_PHOTOS[2];

/** Hero & cards – anchor high so faces stay in frame; crop from the bottom. */
export const MAASAI_CULTURE_IMAGE_POSITION = 'center 16%';

/** Editorial splits on this page – portrait-friendly crops */
export const MAASAI_CULTURE_SPLIT_IMAGE_POSITION = 'center 14%';

export const MAASAI_CULTURE_INTRO = {
  eyebrow: 'Northern Tanzania',
  title: 'Maasai time, arranged with care',
  paragraphs: [
    'Maasai pastoral life runs through much of the north, with open grassland, cattle trails, and bomas that change with the season. From Meleji Homestays in Arusha, we arrange cultural visits when local hosts have agreed to receive guests. Your guide explains etiquette, photography, and pace before you travel.',
    'Some guests book a dedicated cultural day from town. Others add respectful Maasai introductions to a longer safari through Ngorongoro or the Serengeti corridor. Either way, visits are scheduled ahead so families can prepare, never unannounced stops at a roadside manyatta.',
  ],
};

export const MAASAI_CULTURE_HIGHLIGHTS = [
  {
    title: 'Welcome songs & dance',
    body: 'When hosts invite you in, the visit often opens with song and movement in the boma. Guests may be invited to join in; your guide helps you follow local custom.',
  },
  {
    title: 'Life around the cattle',
    body: 'Herding and household routines are at the heart of Maasai identity. Hosts often share how families organise grazing, shelter, and daily work when they choose to open that conversation.',
  },
  {
    title: 'Beadwork & craft',
    body: 'Colourful beadwork and leatherwork are everyday skills. On some visits you can watch work in progress, ask questions, and learn what patterns mean in local dress.',
  },
  {
    title: 'Patient Q&A',
    body: 'Guides translate so you can ask respectfully about history, land, and modern life. The tone is conversation, not a performance for tourists.',
  },
  {
    title: 'Photography with consent',
    body: 'Your Meleji team explains when photos are welcome and when to put the camera away. Children and families are never treated as props.',
  },
  {
    title: 'Safari days in Maasai country',
    body: 'Game drives toward the crater and beyond cross landscapes where Maasai herders are part of the view. We can discuss cultural time alongside wildlife days when you plan your route.',
  },
];

export const MAASAI_CULTURE_GALLERY_LEAD =
  'Frames from pre-arranged cultural days and host-led introductions. Each visit looks different because hosts set the programme.';

export const MAASAI_CULTURE_SAFARI_NOTE = {
  title: 'Combine with a northern safari',
  body: 'Maasai cultural time pairs naturally with multi-day routes from Arusha. Tell us your dates and wildlife priorities; the team will suggest where a cultural morning or afternoon fits without rushing the drive.',
  href: '/pages/safaris/',
  cta: 'Browse safari packages',
};

/** Gallery items for the culture page – hero first, no sitewide duplicate. */
export const MAASAI_CULTURE_GALLERY = (() => {
  const hero = MAASAI_CULTURE_HERO_PHOTO;
  const rest = MAASAI_CULTURE_PAGE_PHOTOS.filter((photo) => photo.src !== hero.src);
  return [hero, ...rest].map((photo, index) => ({
    ...photo,
    featured: index < 2,
  }));
})();