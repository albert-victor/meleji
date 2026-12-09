/**
 * Meleji House car rental and transport photography – `moments/rental*` & `safari-cars*`.
 */
import rentalMain from '../assets/images/moments/rental-servcies.jpg';
import rental2 from '../assets/images/moments/rentals2.jpg';
import rental3 from '../assets/images/moments/rentals3.jpg';
import rental4 from '../assets/images/moments/rentals4.jpg';
import rental5 from '../assets/images/moments/rentals5.jpg';
import rental6 from '../assets/images/moments/rentals6.jpg';
import safariCars from '../assets/images/moments/safari-cars.jpg';
import safariCars2 from '../assets/images/moments/safari-cars2.jpg';

/** @type {{ src: string, alt: string, featured?: boolean }[]} */
export const CAR_RENTAL_GALLERY = [
  {
    src: rentalMain,
    alt: 'Meleji House vehicle ready for guest transfers and day trips',
    featured: true,
  },
  { src: safariCars, alt: 'Safari-ready vehicle from Meleji House', featured: true },
  { src: safariCars2, alt: '4x4 transport arranged through Meleji Homestays' },
  { src: rental2, alt: 'Guest pickup and local transport with Meleji' },
  { src: rental3, alt: 'Comfortable seating for road days from Arusha' },
  { src: rental4, alt: 'Meleji car rental and transfer service' },
  { src: rental5, alt: 'On the road with Meleji House drivers' },
  { src: rental6, alt: 'Transport for safaris and airport runs, arranged on enquiry' },
];