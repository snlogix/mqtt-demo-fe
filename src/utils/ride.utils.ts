import { getRandomSuratLocation } from './randomSuratLocation';

export const buildRandomSuratRidePayload = () => {
  let pickup = getRandomSuratLocation();
  let drop = getRandomSuratLocation();

  // ensure pickup ≠ drop
  while (pickup.address === drop.address) {
    drop = getRandomSuratLocation();
  }

  return {
    pickupLocation: {
      type: 'Point',
      coordinates: pickup.coordinates, // [lng, lat]
      address: pickup.address,
    },
    dropoffLocation: {
      type: 'Point',
      coordinates: drop.coordinates,
      address: drop.address,
    },
  };
};
