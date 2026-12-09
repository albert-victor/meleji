import { buildWhatsAppHref } from './contact.js';

import kelvinPortrait from '../assets/images/moments/Man-behind-iMPACT.jpg';

export const WHATSAPP_WIDGET = {
  name: 'Kelvin',
  barLabel: 'Plan with Kelvin',
  status: 'Usually replies soon',
  portraitSrc: kelvinPortrait,
  portraitAlt: 'Kelvin Meleji at Meleji Homestays',
  intro:
    "Jambo! I'm Kelvin. I help guests plan accommodation at Meleji, safaris, and trips from our base in Arusha.",
  question:
    'Looking for homestay, a safari expert, car rental in Arusha, or Meleji Foundation? Tap below on WhatsApp with what you need and your travel dates.',
  waPrefill:
    'Jambo Kelvin. I am on the Meleji website. I need help with: (homestay / safari / car rental / foundation). My dates: ',
};

export function buildKelvinWhatsAppHref() {
  return buildWhatsAppHref(WHATSAPP_WIDGET.waPrefill);
}