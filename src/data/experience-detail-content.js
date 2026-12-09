import food1 from '../assets/images/safari-activities/swahili-food/swahili-food_class.jpg';
import food2 from '../assets/images/safari-activities/swahili-food/swahili_food_class2.jpg';
import expFood from '../assets/images/optimized/expFood-1600.webp';
import { COFFEE_TOUR_STEP_IMAGES } from './coffee-tour-images.js';
import waterfallImg from '../assets/images/sticky-sections/waterfalls_1.jpg';
import momentsImg from '../assets/images/moments/moments.jpg';
import momentField from '../assets/images/moments/in_the_Field.jpg';
import momentBanner from '../assets/images/moments/c1b2d090-2feb-4c12-9423-6315de68c646.jpg';
import { COFFEE_HOMESTAY, EXPERIENCE_CULTURE, FOOD_PRICING, FOUNDATION_PRICING, formatUsd } from './pricing.js';

/** @type {{ step: number, room: string, title: string, body: string, image?: { src: string, alt: string } }[]} */
export const COFFEE_JOURNEY_STEPS = [
  {
    step: 1,
    room: 'Arrival room',
    title: 'Meet your Meleji guide',
    body: 'You are the guest on this tour. A Meleji tour guide leads the route while hosts set the welcome at the homestay. Expect a relaxed morning or afternoon, with pace suited to your group.',
    image: COFFEE_TOUR_STEP_IMAGES[0],
  },
  {
    step: 2,
    room: 'Shamba display',
    title: 'Where coffee is planted',
    body: 'The circuit starts with a prepared display of shrubs, shade, and seasonal care. You see how coffee is planted and tended here in the north. There is no waiting for new plants to mature.',
    image: COFFEE_TOUR_STEP_IMAGES[1],
  },
  {
    step: 3,
    room: 'Picking station',
    title: 'Cherries and harvest',
    body: 'Your guide shows how farmers spot ripe cherries and why timing matters. You handle prepared fruit at a picking station and learn what happens before processing begins.',
    image: COFFEE_TOUR_STEP_IMAGES[2],
  },
  {
    step: 4,
    room: 'Processing bay',
    title: 'Processing and drying',
    body: 'Move into the next room for pulping, washing, and drying demonstrations. Batches on show reflect real farm practice and shift with the season.',
    image: COFFEE_TOUR_STEP_IMAGES[3],
  },
  {
    step: 5,
    room: 'Roasting room',
    title: 'Roasting',
    body: 'Watch beans change colour and aroma in the roasting space. Your guide explains heat, timing, and how roast level shapes the cup you will taste later.',
    image: COFFEE_TOUR_STEP_IMAGES[4],
  },
  {
    step: 6,
    room: 'Brew corner',
    title: 'Grinding and brewing',
    body: 'Grind the roast you followed through the circuit and brew with methods kept ready at the homestay. You take part as much or as little as you prefer.',
    image: COFFEE_TOUR_STEP_IMAGES[5],
  },
  {
    step: 7,
    room: 'Tasting table',
    title: 'Your cup at the table',
    body: `Finish with a served tasting of the coffee you traced from cherry to cup. Guide rate ${formatUsd(COFFEE_HOMESTAY.perPerson)} per person. Each guest books a ticket. The team confirms headcount on enquiry.`,
    image: COFFEE_TOUR_STEP_IMAGES[6],
  },
];

export const FOOD_EXPERIENCE_IMAGES = [
  { src: food1, alt: 'Guests learning to prepare Swahili dishes' },
  { src: food2, alt: 'Shared cooking session with hosts' },
  { src: expFood, alt: 'Home-cooked meal at Meleji Homestays' },
];

/** @type {{ name: string, description: string }[]} */
export const FOOD_DISH_NOTES = [
  { name: 'Maharage (beans)', description: 'Slow-cooked beans seasoned with local spices – a staple on many plates.' },
  { name: 'Mboga (greens)', description: 'Seasonal vegetables prepared simply alongside rice or ugali.' },
  { name: 'Ugali or rice', description: 'Starch options depending on what the kitchen prepares that day.' },
  { name: 'Chapati', description: 'Flatbread when flour is available and hosts have time to prepare it.' },
  { name: 'Grilled options', description: 'Sometimes offered when ingredients allow – confirm when you book.' },
];

export const FOOD_PRICING_NOTES = [
  `${formatUsd(FOOD_PRICING.plate)} – one served meal (per plate, not per ingredient).`,
  `${formatUsd(FOOD_PRICING.fullDay)} – lunch and dinner on the same day (package – confirm serving style with hosts).`,
  'Menus shift with market availability. Share dietary needs when you enquire.',
];

export const CULTURE_DETAIL = {
  panels: [
    {
      title: 'Hosts first, at the homestay',
      body: 'You meet your Meleji guide in Arusha. They outline dress, gifts, photography, and what the day might include before any community time.',
    },
    {
      title: 'Foundation time (separate booking)',
      body: 'Approved visits to Meleji Children Foundation follow safeguarding on our foundation pages. Cultural Maasai days and foundation days are booked on their own terms.',
    },
    {
      title: 'Half-day or safari add-on',
      body: 'Most cultural visits suit a morning or afternoon from town. On multi-day safaris, the team suggests realistic slots so wildlife drives and community time are not rushed.',
    },
  ],
  pricingTiers: [
    {
      label: 'Foundation campus day',
      amount: EXPERIENCE_CULTURE.foundationVisitFrom,
      unit: 'per person',
      note: 'Volunteer-day guide rate when you join an approved foundation activity.',
    },
    {
      label: 'Host-led community visit',
      amount: null,
      unit: 'quoted on enquiry',
      note: 'Depends on introductions available, transport, and group size.',
    },
    {
      label: 'Child sponsorship (optional)',
      amount: FOUNDATION_PRICING.childSponsorFrom,
      unit: 'per month',
      note: 'Private sponsorship – separate from a single visit; team explains reporting.',
    },
  ],
  details: [
    'Introductory meeting with Meleji hosts before any community visit',
    'Safeguarding rules for foundation time (pre-booked only)',
    'Respect for photography and privacy requests from local families',
    'Whatsapp confirmation of date, meeting point, and dress code',
  ],
};

export const FOOD_PRICING_TIERS = [
  { label: 'Per plate', amount: FOOD_PRICING.plate, unit: 'one served meal' },
  { label: 'Lunch + dinner', amount: FOOD_PRICING.fullDay, unit: 'same day at the homestay' },
];

export const COFFEE_PRICING_TIERS = [
  {
    label: 'Homestay coffee journey',
    amount: COFFEE_HOMESTAY.perPerson,
    unit: 'per person',
    note: 'Multiply by each participant in your enquiry.',
  },
];

export const NATURE_DETAIL = {
  images: [
    { src: waterfallImg, alt: 'Forest waterfall outing with a guide' },
    { src: momentsImg, alt: 'Trails and open ground near the homestay' },
    { src: momentField, alt: 'Guests walking with hosts in the Arusha countryside' },
  ],
  panels: [
    {
      title: 'Trails and waterfalls',
      body: 'Half-day outings can include waterfall walks with guides who know the terrain and seasonal conditions.',
    },
    {
      title: 'What to bring',
      body: 'Sturdy shoes, rain layer, and water. Routes may change if paths are wet or river levels are high.',
    },
    {
      title: 'Fitness and timing',
      body: 'Routes range from gentle walks to steeper waterfall approaches. Share mobility needs when you enquire.',
    },
  ],
  pricingTiers: [
    {
      label: 'Half-day guided outing',
      amount: null,
      unit: 'quoted on enquiry',
      note: 'Guide, timing, and meet point confirmed before you depart.',
    },
    {
      label: 'Waterfall walk add-on',
      amount: null,
      unit: 'quoted on enquiry',
      note: 'Seasonal access; may pair with a homestay stay or safari free day.',
    },
  ],
  details: [
    'Licensed or known local guide assigned by the Meleji team',
    'Safety briefing and realistic pace for your group',
    'Packed water recommendation; lunch optional on longer routes',
    'Transport from the homestay quoted separately when needed',
  ],
};
