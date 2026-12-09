/**
 * Homestay & safari coffee tour photography (`safari-activities/cofee tours/`).
 * Files named `main-*` are profile / hero picks; the rest fill stages and gallery.
 */
import main1 from '../assets/images/safari-activities/cofee tours/main-1.jpg';
import main02 from '../assets/images/safari-activities/cofee tours/main-02.jpg';
import img035 from '../assets/images/safari-activities/cofee tours/035da8d1-515e-4952-bbf6-d9b52223ce68.jpg';
import img0b1 from '../assets/images/safari-activities/cofee tours/0b199faf-9aee-4fd5-9bff-490e997b28ed.jpg';
import img172 from '../assets/images/safari-activities/cofee tours/1726a1e7-0a6a-496a-8d05-8bed5add2c50.jpg';
import img6c4 from '../assets/images/safari-activities/cofee tours/6c454132-fc99-40aa-b9c6-df354f3bbf82.jpg';
import img724 from '../assets/images/safari-activities/cofee tours/7244663a-b1e0-45a2-8be7-d68d73ddf130.jpg';
import img93a from '../assets/images/safari-activities/cofee tours/93af01a7-7d14-459a-b44e-b45b92b7e5c1.jpg';
import img987 from '../assets/images/safari-activities/cofee tours/987d8095-e8b6-47c7-ab07-e00f45cee69b.jpg';
import imgb55 from '../assets/images/safari-activities/cofee tours/b5560b0d-f98b-417f-b0e2-a1de2ba618ff.jpg';
import imgb9b from '../assets/images/safari-activities/cofee tours/b9b8b4f4-68b9-42b9-8d0f-00499142f23d.jpg';
import imgc13 from '../assets/images/safari-activities/cofee tours/c1338830-24b0-4ca6-9a37-a7b32564fa02.jpg';
import imgca2 from '../assets/images/safari-activities/cofee tours/ca286fbf-4af0-4e22-9862-f42431e12075.jpg';
import imgdfa from '../assets/images/safari-activities/cofee tours/dfa230d6-9c72-4b34-94ae-5d7a04cc808d.jpg';
import imge99 from '../assets/images/safari-activities/cofee tours/e996e95f-d8a8-4e5c-9451-07028a65f175.jpg';
import {
  MOMENTS_COFFEE_EXP_PHOTOS,
  MOMENTS_FIELD_PHOTOS,
} from './moments-coffee-outdoor-gallery.js';

/** @type {{ src: string, alt: string, featured?: boolean }[]} */
export const COFFEE_TOUR_PHOTOS = [
  { src: main1, alt: 'Guest and guide at the homestay coffee tour', featured: true },
  { src: main02, alt: 'Coffee preparation stations along the tour route', featured: true },
  { src: img172, alt: 'Coffee shrubs and shade trees on the tour path' },
  { src: img6c4, alt: 'Ripe coffee cherries ready for picking demo' },
  { src: img724, alt: 'Pulping and washing stage display' },
  { src: img93a, alt: 'Drying beds and parchment coffee' },
  { src: img987, alt: 'Roasting room with beans on the fire' },
  { src: imgb55, alt: 'Grinding fresh roast before brewing' },
  { src: imgb9b, alt: 'Brewing station with traditional kettle' },
  { src: imgca2, alt: 'Guests tasting coffee at the end of the tour' },
  { src: img035, alt: 'Meleji hosts welcome guests to the coffee journey' },
  { src: img0b1, alt: 'Hands-on picking lesson with prepared cherries' },
  { src: imgc13, alt: 'Sorting and quality check along the route' },
  { src: imgdfa, alt: 'Prepared room showing planted seedlings in context' },
  { src: imge99, alt: 'Finished cup served after the full circuit' },
];

/** Homestay coffee frames and field outings – shown after the tour-route grid on the coffee page. */
export const COFFEE_HOMESTAY_MOMENTS_GALLERY = [
  ...MOMENTS_COFFEE_EXP_PHOTOS.map((p) => ({ ...p, featured: false })),
  ...MOMENTS_FIELD_PHOTOS.map((p) => ({ ...p, featured: false })),
];

function dedupePhotos(items) {
  const seen = new Set();
  return items.filter((item) => {
    if (!item?.src || seen.has(item.src)) return false;
    seen.add(item.src);
    return true;
  });
}

/** Full coffee page photo grid – tour route + homestay moments (top of page). */
export const COFFEE_PAGE_GALLERY = dedupePhotos([
  ...COFFEE_TOUR_PHOTOS,
  ...COFFEE_HOMESTAY_MOMENTS_GALLERY,
]);

export const COFFEE_TOUR_HERO = [main1, main02, img172];

/** One unique photo per journey stage (steps 1–7). */
export const COFFEE_TOUR_STEP_IMAGES = [
  { src: main1, alt: 'Meleji tour guide welcomes the guest' },
  { src: imgdfa, alt: 'Planting and cultivation display room' },
  { src: img6c4, alt: 'Cherry harvest demonstration' },
  { src: img724, alt: 'Processing and drying stations' },
  { src: img987, alt: 'Roasting demonstration' },
  { src: imgb55, alt: 'Grinding and brewing' },
  { src: imgca2, alt: 'Tasting your cup' },
];