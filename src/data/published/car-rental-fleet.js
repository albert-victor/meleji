/**
 * Fleet card photography – user assets in `car rental/`, stock in `rental-fleet/`, Escudo from moments.
 */
import cityBicycle from '../../assets/images/rental-fleet/city-bicycle.jpg';
import trailBicycle from '../../assets/images/rental-fleet/trail-bicycle.jpg';
import streetMotorcycle from '../../assets/images/rental-fleet/street-motorcycle.jpg';
import suzukiEscudo from '../../assets/images/moments/rentals4.jpg';
import toyotaRav4 from '../../assets/images/rental-fleet/toyota-rav4.jpg';
import toyotaAlphard from '../../assets/images/rental-fleet/toyota-alphard.jpg';
import toyotaHiace from '../../assets/images/car rental/toyota hiace.png';
import landCruiserImg from '../../assets/images/car rental/toyota land cruiser.jpg';
import nissanXTrail from '../../assets/images/car rental/nissan x trail.jpg';
import safariCoaster from '../../assets/images/rental-fleet/safari-coaster.jpg';
import toyotaPrado from '../../assets/images/rental-fleet/toyota-land-cruiser-prado.jpg';

/**
 * @typedef {{
 *   id: string,
 *   name: string,
 *   category: 'bicycle' | 'motorcycle' | 'car' | 'van' | 'suv',
 *   pricePerDayUsd?: number,
 *   priceOnRequest?: boolean,
 *   imageSrc: string,
 *   imageAlt: string,
 *   capacity: string,
 *   traits: string[],
 * }} RentalVehicle
 */

/** @type {RentalVehicle[]} */
export const rentalFleet = [
  {
    id: 'city-bicycle',
    name: 'City bicycle',
    category: 'bicycle',
    pricePerDayUsd: 10,
    imageSrc: cityBicycle,
    imageAlt: 'Blue city bicycle – representative of daily bicycle hire',
    capacity: '1 rider',
    traits: ['Lock included', 'Helmet on request', 'Best for neighbourhood errands'],
  },
  {
    id: 'trail-bicycle',
    name: 'Trail bicycle',
    category: 'bicycle',
    pricePerDayUsd: 10,
    imageSrc: trailBicycle,
    imageAlt: 'Mountain bicycle – representative of trail-day hire',
    capacity: '1 rider',
    traits: ['Day rides from the house', 'Basic toolkit', 'Brief route tips from staff'],
  },
  {
    id: 'street-motorcycle',
    name: 'Street motorcycle',
    category: 'motorcycle',
    pricePerDayUsd: 40,
    imageSrc: streetMotorcycle,
    imageAlt: 'Street motorcycle – representative of daily motorcycle hire',
    capacity: '1–2 riders',
    traits: ['Valid licence required', 'Helmet provided', 'Town and short highway days'],
  },
  {
    id: 'suzuki-escudo',
    name: 'Suzuki Escudo',
    category: 'suv',
    pricePerDayUsd: 100,
    imageSrc: suzukiEscudo,
    imageAlt: 'Suzuki Escudo compact 4x4 from the Meleji rental fleet',
    capacity: 'Up to 5',
    traits: ['Compact 4x4', 'Starter fuel included', 'Airport and town transfers'],
  },
  {
    id: 'toyota-rav4',
    name: 'Toyota RAV4',
    category: 'suv',
    pricePerDayUsd: 100,
    imageSrc: toyotaRav4,
    imageAlt: 'Toyota RAV4 SUV for regional day hire',
    capacity: 'Up to 5',
    traits: ['Comfortable cabin', 'Starter fuel included', 'Luggage for small groups'],
  },
  {
    id: 'land-cruiser',
    name: 'Land Cruiser',
    category: 'suv',
    priceOnRequest: true,
    imageSrc: landCruiserImg,
    imageAlt: 'Toyota Land Cruiser from the Meleji rental fleet',
    capacity: '6–7 guests',
    traits: ['Fuel & oil quoted on enquiry', 'Pop-up roof for game drives', 'Safari and long road days'],
  },
  {
    id: 'toyota-alphard',
    name: 'Toyota Alphard',
    category: 'van',
    priceOnRequest: true,
    imageSrc: toyotaAlphard,
    imageAlt: 'Toyota Alphard executive van',
    capacity: 'Up to 7',
    traits: ['Executive seating', 'Driver usually included', 'Quoted for your dates'],
  },
  {
    id: 'toyota-hiace',
    name: 'Toyota HiAce',
    category: 'van',
    priceOnRequest: true,
    imageSrc: toyotaHiace,
    imageAlt: 'Toyota HiAce passenger van from the Meleji rental fleet',
    capacity: 'Up to 9',
    traits: ['Group airport runs', 'Cool box on request', 'Quoted with driver options'],
  },
  {
    id: 'safari-coaster',
    name: 'Toyota Coaster',
    category: 'van',
    priceOnRequest: true,
    imageSrc: safariCoaster,
    imageAlt: 'Toyota Coaster minibus for large groups',
    capacity: 'Up to 22',
    traits: ['Teams and school groups', 'Driver included in quote', 'Fuel discussed on enquiry'],
  },
  {
    id: 'toyota-land-cruiser-prado',
    name: 'Land Cruiser Prado',
    category: 'suv',
    priceOnRequest: true,
    imageSrc: toyotaPrado,
    imageAlt: 'Toyota Land Cruiser Prado 4x4',
    capacity: 'Up to 5',
    traits: ['Balanced 4×4', 'Long day-trip comfort', 'Fuel quote on enquiry'],
  },
  {
    id: 'nissan-x-trail',
    name: 'Nissan X-Trail',
    category: 'suv',
    priceOnRequest: true,
    imageSrc: nissanXTrail,
    imageAlt: 'Nissan X-Trail from the Meleji rental fleet',
    capacity: 'Up to 5',
    traits: ['Mid-size SUV', 'Regional day trips', 'Availability on enquiry'],
  },
];

/** @alias */
export const allRentalFleet = rentalFleet;

export const CUSTOM_RENTAL_ID = 'custom';