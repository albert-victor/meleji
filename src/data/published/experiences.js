import foodImg from '../../assets/images/optimized/expFood-1600.webp';
import { COFFEE_TOUR_HERO } from '../coffee-tour-images.js';
import coffeeImg from '../../assets/images/optimized/expCoffee-1600.webp';
import { MAASAI_TOUR_PHOTOS } from '../maasai-tour-images.js';
import { MAASAI_CULTURE_HERO_PHOTO, MAASAI_CULTURE_IMAGE_POSITION } from '../maasai-cultural-content.js';
import natureImg from '../../assets/images/optimized/waterfall-1600.webp';
import waterfallImg from '../../assets/images/sticky-sections/waterfalls_1.jpg';
import { COFFEE_HOMESTAY, FOOD_PRICING, formatUsd } from '../pricing.js';
import {
  COFFEE_PRICING_TIERS,
  CULTURE_DETAIL,
  FOOD_PRICING_TIERS,
  NATURE_DETAIL,
} from '../experience-detail-content.js';
import { experiencePriceSummary } from '../../components/experience-pricing.js';

export const publishedExperiences = [
  {
    id: 'swahili-food',
    status: 'published',
    title: 'Swahili food',
    slug: 'swahili-food',
    summary: 'Host-cooked plates and full-day dining with the family.',
    priceSummary: experiencePriceSummary(FOOD_PRICING_TIERS),
    longDescription:
      'Swahili dishes meet everyday local favourites at the homestay: maharage (beans), mboga mboga (greens), chapati, rice, grilled meats when available, and seasonal produce from nearby markets. Book per plate or a full day of lunch and dinner with the hosts.',
    imageSrc: foodImg,
    imageAlt: 'Guests sharing a meal at Meleji',
    landscapeSrc: foodImg,
    pricingTiers: FOOD_PRICING_TIERS,
    inclusions: [
      `${formatUsd(FOOD_PRICING.plate)} per plate – one served meal`,
      `${formatUsd(FOOD_PRICING.fullDay)} – lunch and dinner same day`,
      'Couples and small groups welcome – note party size when booking',
      'Dietary needs shared in advance',
      'Confirmed by WhatsApp or phone with the team',
    ],
    href: '/pages/experiences/swahili-food/',
    enquiryHref: '/pages/booking/?experience=swahili-food',
  },
  {
    id: 'coffee',
    status: 'published',
    title: 'Coffee experience',
    slug: 'coffee',
    summary: 'Guided seedling-to-cup tour with your Meleji host.',
    priceSummary: experiencePriceSummary(COFFEE_PRICING_TIERS),
    longDescription:
      'A Meleji tour guide leads you as the guest on a prepared route from planting to harvest, processing, roasting, and brewing. Each stage has its own room with demonstrations ready. You finish with your cup. Allow a relaxed morning or afternoon. One ticket per person on enquiry.',
    imageSrc: COFFEE_TOUR_HERO[0],
    imageAlt: 'Guest and guide on the homestay coffee tour',
    landscapeSrc: COFFEE_TOUR_HERO[1] ?? coffeeImg,
    gallery: COFFEE_TOUR_HERO.map((src, i) => ({
      src,
      alt: i === 0 ? 'Homestay coffee tour welcome' : 'Coffee tour preparation room',
    })),
    pricingTiers: COFFEE_PRICING_TIERS,
    inclusions: [
      `${formatUsd(COFFEE_HOMESTAY.perPerson)} per person – one ticket each`,
      'Meleji tour guide for the full circuit',
      'Seven staged rooms from cherry to cup',
      'Tasting at the end of the route',
      'Materuni waterfall coffee days are booked under safaris',
    ],
    href: '/pages/experiences/coffee/',
    enquiryHref: '/pages/booking/?experience=coffee',
  },
  {
    id: 'culture',
    status: 'published',
    title: 'Maasai & cultural visits',
    slug: 'culture',
    summary: 'Host-arranged Maasai cultural days and respectful community introductions from Arusha.',
    priceSummary: experiencePriceSummary(CULTURE_DETAIL.pricingTiers),
    longDescription:
      'Pre-arranged Maasai cultural days from Arusha: welcome in the boma, songs when hosts invite you, and guided time with families who agreed to receive guests.',
    imageSrc: MAASAI_CULTURE_HERO_PHOTO.src,
    imageAlt: MAASAI_CULTURE_HERO_PHOTO.alt,
    landscapeSrc: MAASAI_TOUR_PHOTOS[1].src,
    cardImagePosition: MAASAI_CULTURE_IMAGE_POSITION,
    gallery: MAASAI_TOUR_PHOTOS.map(({ src, alt }) => ({ src, alt })),
    pricingTiers: CULTURE_DETAIL.pricingTiers,
    inclusions: CULTURE_DETAIL.details,
    href: '/pages/experiences/culture/',
    enquiryHref: '/pages/booking/?experience=culture',
  },
  {
    id: 'nature',
    status: 'published',
    title: 'Nature & hiking',
    slug: 'nature',
    summary: 'Trails and waterfall walks with local guides.',
    priceSummary: experiencePriceSummary(NATURE_DETAIL.pricingTiers),
    longDescription:
      'Shorter walks and waterfall outings can be organised with guides who know the terrain. Difficulty, timing, transport, and what to bring are explained before you set out.',
    imageSrc: natureImg,
    imageAlt: 'Waterfall surrounded by forest',
    landscapeSrc: waterfallImg,
    pricingTiers: NATURE_DETAIL.pricingTiers,
    inclusions: NATURE_DETAIL.details,
    href: '/pages/experiences/nature/',
    enquiryHref: '/pages/booking/?experience=nature',
  },
];