import { normalizeBookingRoomParam } from '../data/booking-room-options.js';
import { CUSTOM_RENTAL_ID } from '../data/published/car-rental-fleet.js';
import { normalizeRentalParam, getRentalVehicleById } from '../data/booking-rental-options.js';

/**
 * @param {{
 *   room?: string,
 *   occupancy?: string,
 *   experience?: string,
 *   rental?: string,
 *   driver?: 'with-driver',
 *   arrival?: string,
 *   departure?: string,
 *   guests?: string,
 * }} [params]
 */
export function buildBookingHref(params = {}) {
  const q = new URLSearchParams();
  if (params.room) {
    const room = normalizeBookingRoomParam(params.room);
    if (room) q.set('room', room);
  }
  if (params.occupancy) q.set('occupancy', params.occupancy);
  if (params.arrival) q.set('arrival', params.arrival);
  if (params.departure) q.set('departure', params.departure);
  if (params.guests) q.set('guests', params.guests);
  if (params.experience) q.set('experience', params.experience);
  if (params.rental) {
    const rental = normalizeRentalParam(params.rental);
    if (rental === CUSTOM_RENTAL_ID) q.set('rental', CUSTOM_RENTAL_ID);
    else if (rental && getRentalVehicleById(rental)) q.set('rental', rental);
  }
  if (params.driver === 'with-driver') q.set('driver', 'with-driver');
  const query = q.toString();
  const base = query ? `/pages/booking/?${query}` : '/pages/booking/';
  return `${base}#bookingForm`;
}