import { SURAT_LOCATIONS } from './suratLocations';

export const getRandomSuratLocation = () => {
  const index = Math.floor(Math.random() * SURAT_LOCATIONS.length);
  return SURAT_LOCATIONS[index];
};
