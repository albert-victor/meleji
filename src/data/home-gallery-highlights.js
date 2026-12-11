import { COFFEE_TOUR_PHOTOS } from './coffee-tour-images.js';
import { OUR_TEAM_GALLERY } from './team-gallery.js';
import { MAASAI_TOUR_PHOTOS } from './maasai-tour-images.js';
import { MELEJI_HOUSE_GALLERY } from './meleji-house-gallery.js';
import coffee8 from '../assets/images/moments/coffee-8.jpg';
import moments9 from '../assets/images/moments/moments9.jpg';
import safariCars from '../assets/images/moments/safari-cars.jpg';
import { HOME_IMAGES } from './home-images.js';
import { uniqueGalleryTiles } from './gallery-utils.js';

/**
 * Small collage on the homepage – subset of the full gallery archive.
 * @type {{ src: string, alt: string }[]}
 */
export const HOME_GALLERY_HIGHLIGHTS = uniqueGalleryTiles([
  OUR_TEAM_GALLERY[0],
  COFFEE_TOUR_PHOTOS[0],
  { src: coffee8, alt: 'Coffee tour tasting with Meleji hosts' },
  MELEJI_HOUSE_GALLERY[0],
  MAASAI_TOUR_PHOTOS[0],
  { src: safariCars, alt: 'Safari vehicle ready for a northern route' },
  { src: moments9, alt: 'Guests on a Meleji day out' },
  { src: HOME_IMAGES.waterfall, alt: 'Waterfall and forest walk near Arusha' },
]);