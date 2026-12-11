import { HOME_IMAGES } from './home-images.js';
import { FOUNDATION_GALLERY } from './foundation-images.js';
import { MELEJI_HOUSE_GALLERY } from './meleji-house-gallery.js';
import { MAASAI_TOUR_PHOTOS } from './maasai-tour-images.js';
import { HADZABE_TOUR_PHOTOS } from './hadzabe-tour-images.js';
import { CAR_RENTAL_GALLERY } from './car-rental-gallery.js';
import { uniqueGalleryTiles } from './gallery-utils.js';
import { MOMENTS_COFFEE_AND_FIELD_TILES } from './moments-coffee-outdoor-gallery.js';
import {
  MOMENTS_ARCHIVE_GALLERY,
  MOMENTS_FOUNDATION_GALLERY,
  MOMENTS_LANDSCAPE_GALLERY,
} from './moments-archive-gallery.js';
import { COFFEE_TOUR_PHOTOS } from './coffee-tour-images.js';
import { OUR_TEAM_GALLERY } from './team-gallery.js';

/**
 * Mosaic gallery sections – `layout: 'grid'` uses compact tiles; default is collage mosaic.
 * @type {{ eyebrow: string, title: string, lead?: string, layout?: 'grid', tiles: { src: string, alt: string, slot?: string }[] }[]}
 */
export const GALLERY_SECTIONS = [
  {
    eyebrow: 'Homestay',
    title: 'Rooms, bathrooms & shared spaces',
    lead: 'Sleeping areas plus kitchen, bath, and corners guests use every day.',
    layout: 'grid',
    tiles: uniqueGalleryTiles(
      MELEJI_HOUSE_GALLERY.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        slot: 'a',
      })),
    ),
  },
  {
    eyebrow: 'Experiences',
    title: 'Coffee, food, and time outdoors',
    lead: 'Local classes and outings guests often pair with a stay in Arusha.',
    layout: 'grid',
    tiles: uniqueGalleryTiles([
      ...MOMENTS_COFFEE_AND_FIELD_TILES.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        slot: 'a',
      })),
      ...MOMENTS_ARCHIVE_GALLERY.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        slot: 'a',
      })),
      ...COFFEE_TOUR_PHOTOS.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        slot: 'a',
      })),
      { src: HOME_IMAGES.expFood, alt: 'Guests sharing a Swahili meal' },
      { src: HOME_IMAGES.actSwahili1, alt: 'Swahili food class in the kitchen' },
      { src: HOME_IMAGES.actSwahili2, alt: 'Cooking with local hosts' },
      { src: HOME_IMAGES.actSwahili3, alt: 'Swahili food experience' },
      { src: HOME_IMAGES.actWaterfalls1, alt: 'Waterfall excursion near Arusha' },
      { src: HOME_IMAGES.actWaterfalls2, alt: 'Forest walk near waterfalls' },
      { src: HOME_IMAGES.specialMoments, alt: 'Guests at Meleji Homestays' },
      { src: HOME_IMAGES.specialMoments2, alt: 'Shared time at the homestay' },
      { src: HOME_IMAGES.moments, alt: 'Moments with guests at Meleji' },
    ]),
  },
  {
    eyebrow: 'Meleji team',
    title: 'Our team',
    lead: 'Hosts, coordinators, and guides who meet guests in Arusha and on the road.',
    layout: 'grid',
    tiles: uniqueGalleryTiles(
      OUR_TEAM_GALLERY.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        slot: 'a',
      })),
    ),
  },
  {
    eyebrow: 'Cultural visits',
    title: 'Maasai, Hadzabe & community time',
    lead: 'Cultural days from Arusha – Maasai visits, Hadzabe routes, and the same frames guests see on the homepage.',
    layout: 'grid',
    tiles: uniqueGalleryTiles(
      [...MAASAI_TOUR_PHOTOS, ...HADZABE_TOUR_PHOTOS].map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        slot: 'a',
      })),
    ),
  },
  {
    eyebrow: 'Arusha',
    title: 'City tours & local markets',
    lead: 'Urban mornings and market aisles – guided with Meleji in Arusha.',
    layout: 'grid',
    tiles: uniqueGalleryTiles([
      { src: HOME_IMAGES.actCity1, alt: 'Streets and skyline around Arusha' },
      { src: HOME_IMAGES.actCity2, alt: 'Neighbourhood views on a city tour' },
      { src: HOME_IMAGES.actCity3, alt: 'Coffee stop in Arusha' },
      { src: HOME_IMAGES.actMarket1, alt: 'Colour and movement at Central Market' },
      { src: HOME_IMAGES.actMarket2, alt: 'Spices and staples at local stalls' },
      { src: HOME_IMAGES.actMarket3, alt: 'Guided market morning in Arusha' },
    ].filter((t) => t.src)),
  },
  {
    eyebrow: 'Transport',
    title: 'Car rental services & transportation',
    lead: 'Vehicles and drivers arranged from Meleji House – airport runs, city days, and park roads quoted when you enquire.',
    layout: 'grid',
    tiles: uniqueGalleryTiles(
      CAR_RENTAL_GALLERY.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        slot: 'a',
      })),
    ),
  },
  {
    eyebrow: 'Foundation',
    title: 'Meleji Children Foundation',
    lead: 'Care, learning, and community moments – from the Meleji Foundation archive.',
    layout: 'grid',
    tiles: uniqueGalleryTiles([
      ...FOUNDATION_GALLERY.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        slot: 'a',
      })),
      ...MOMENTS_FOUNDATION_GALLERY.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        slot: 'a',
      })),
    ]),
  },
  {
    eyebrow: 'Safaris & landscapes',
    title: 'Horizons from Arusha',
    lead: 'Park trips, lakes, and the landscapes that frame longer itineraries.',
    layout: 'grid',
    tiles: uniqueGalleryTiles([
      { src: HOME_IMAGES.landscape, alt: 'Lake and mountain view near Arusha' },
      { src: HOME_IMAGES.momentLake, alt: 'Lake Duluti near Arusha' },
      { src: HOME_IMAGES.storyKilimanjaro, alt: 'Mount Kilimanjaro scenery' },
      { src: HOME_IMAGES.waterfall, alt: 'Waterfall near Arusha' },
      { src: HOME_IMAGES.momentFalls, alt: 'Waterfall day near Arusha' },
      { src: HOME_IMAGES.actMigration1, alt: 'Great Migration wildlife scene' },
      { src: HOME_IMAGES.actMigration2, alt: 'Migration route landscape' },
      { src: HOME_IMAGES.actMigration3, alt: 'Savannah wildlife' },
      { src: HOME_IMAGES.actBalloon1, alt: 'Balloon safari at dawn' },
      { src: HOME_IMAGES.actBalloon2, alt: 'Balloon over the plains' },
      { src: HOME_IMAGES.actGame1, alt: 'Wildlife on a game drive' },
      { src: HOME_IMAGES.actGame2, alt: 'Game drive landscape' },
      ...MOMENTS_LANDSCAPE_GALLERY.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
      })),
    ].filter((t) => t.src)),
  },
];