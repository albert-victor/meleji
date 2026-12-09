/**
 * Daily rental fleet choices for the booking enquiry form (aligned with car-rental cards).
 */
import { allRentalFleet, CUSTOM_RENTAL_ID } from './published/car-rental-fleet.js';

/**
 * @param {string | null | undefined} raw
 */
export function normalizeRentalParam(raw) {
  if (!raw) return undefined;
  const trimmed = raw.trim().toLowerCase();
  if (trimmed === CUSTOM_RENTAL_ID) return CUSTOM_RENTAL_ID;
  return trimmed;
}

/**
 * @param {string} id
 */
export function getRentalVehicleById(id) {
  const key = normalizeRentalParam(id);
  if (key === CUSTOM_RENTAL_ID) {
    return { id: CUSTOM_RENTAL_ID, name: 'Custom vehicle', priceOnRequest: true };
  }
  return allRentalFleet.find((v) => v.id === key);
}

function rentalOptionLabel(vehicle) {
  if (vehicle.priceOnRequest) {
    return `${vehicle.name} – price on request`;
  }
  return `${vehicle.name} – USD ${vehicle.pricePerDayUsd} / day`;
}

export function getBookingRentalSelectOptions(selected = '') {
  const normalized = normalizeRentalParam(selected) ?? selected;
  const fleetOptions = allRentalFleet.map((vehicle) => ({
    value: vehicle.id,
    label: rentalOptionLabel(vehicle),
    selected: vehicle.id === normalized,
  }));
  fleetOptions.push({
    value: CUSTOM_RENTAL_ID,
    label: 'Other model / custom request – price on request',
    selected: CUSTOM_RENTAL_ID === normalized,
  });
  return fleetOptions;
}

/**
 * @param {URLSearchParams} params
 */
export function rentalPrefillFromSearchParams(params) {
  const vehicle = normalizeRentalParam(params.get('rental'));
  /** @type {Record<string, string>} */
  const prefill = {};
  if (vehicle && getRentalVehicleById(vehicle)) prefill.rental_vehicle = vehicle;
  if (params.get('driver') === 'with-driver') prefill.rental_driver = 'with-driver';
  return prefill;
}

/**
 * @param {string} vehicleId
 */
export function getRentalDailyQuote(vehicleId) {
  const vehicle = getRentalVehicleById(vehicleId);
  if (!vehicle || vehicle.priceOnRequest || vehicle.pricePerDayUsd == null) return null;
  return {
    daily: vehicle.pricePerDayUsd,
    label: `${vehicle.name} – USD ${vehicle.pricePerDayUsd} per day (guide rate).`,
  };
}