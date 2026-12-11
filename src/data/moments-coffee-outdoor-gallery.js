/**
 * Homestay coffee experience frames (`moments/COFEE EXP*`) and field outings (`safari-activities/FIELD*`).
 */
import coffeeExp1 from '../assets/images/moments/COFEE EXP1.jpg';
import coffeeExp2 from '../assets/images/moments/COFFEE EXP2.jpg';
import coffeeExp4 from '../assets/images/moments/COFEE EXP4.jpg';
import coffeeExp6 from '../assets/images/moments/COFEE EXP6.jpg';
import coffeeExp7 from '../assets/images/moments/COFFEE EXP7.jpg';
import coffeeExp8 from '../assets/images/moments/COFEE EXP8.jpg';
import fieldMain from '../assets/images/safari-activities/FIELD.jpg';
import field1 from '../assets/images/safari-activities/FIELD1.jpg';
import field3 from '../assets/images/safari-activities/FIELD3.jpg';
import field4 from '../assets/images/safari-activities/FIELD4.jpg';
import coffee8 from '../assets/images/moments/coffee-8.jpg';
import cofee09 from '../assets/images/moments/cofee-09.jpg';
import moments9 from '../assets/images/moments/moments9.jpg';
import safariCars from '../assets/images/moments/safari-cars.jpg';

/** @type {{ src: string, alt: string }[]} */
export const MOMENTS_COFFEE_EXP_PHOTOS = [
  { src: coffeeExp1, alt: 'Homestay coffee experience – preparation with hosts' },
  { src: coffeeExp2, alt: 'Coffee experience – beans and equipment on show' },
  { src: coffeeExp4, alt: 'Guests on the Meleji homestay coffee route' },
  { src: coffeeExp6, alt: 'Coffee tasting moment with Meleji hosts' },
  { src: coffeeExp7, alt: 'Coffee journey station along the homestay tour' },
  { src: coffeeExp8, alt: 'Finished cup after the homestay coffee circuit' },
];

/** @type {{ src: string, alt: string }[]} */
export const MOMENTS_FIELD_PHOTOS = [
  { src: fieldMain, alt: 'Guests and hosts on open ground near Arusha' },
  { src: field1, alt: 'Field outing with the Meleji team' },
  { src: field3, alt: 'Walking through countryside on a host-led day' },
  { src: field4, alt: 'Outdoor time on a field route from the homestay' },
];

/** Recent moments – coffee outings, team days, and safari departures. */
export const MOMENTS_RECENT_GALLERY = [
  { src: coffee8, alt: 'Coffee tour tasting with Meleji hosts' },
  { src: cofee09, alt: 'Coffee experience afternoon with guests' },
  { src: moments9, alt: 'Guests on a Meleji day out from Arusha' },
  { src: safariCars, alt: 'Safari vehicles ready for a northern route' },
];

/** Gallery tiles (coffee exp + field + recent) for the site gallery and coffee experience page. */
export const MOMENTS_COFFEE_AND_FIELD_TILES = [
  ...MOMENTS_COFFEE_EXP_PHOTOS,
  ...MOMENTS_FIELD_PHOTOS,
  ...MOMENTS_RECENT_GALLERY,
];