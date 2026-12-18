import heroBanquet from '../assets/photos/hero-banquet.jpg';
import heroBokeh from '../assets/photos/hero-bokeh.jpg';
import weddingArch from '../assets/photos/wedding-arch.jpg';
import candlelitTable from '../assets/photos/candlelit-table.jpg';
import eveningReception from '../assets/photos/evening-reception.jpg';
import engagementStage from '../assets/photos/engagement-stage.jpg';
import hangingLights from '../assets/photos/hanging-lights.jpg';
import champagnePour from '../assets/photos/champagne-pour.jpg';
import corporateBanquet from '../assets/photos/corporate-banquet.jpg';
import cocktailReception from '../assets/photos/cocktail-reception.jpg';
import floralCandles from '../assets/photos/floral-candles.jpg';
import whiteFloralHall from '../assets/photos/white-floral-hall.jpg';
import culturalMandap from '../assets/photos/cultural-mandap.jpg';
import birthdayDinner from '../assets/photos/birthday-dinner.jpg';
import goldSilkBackdrop from '../assets/photos/gold-silk-backdrop.png';

/**
 * Centralised Homepage Hero Background Configuration.
 */
export const heroMediaConfig = {
  src: heroBokeh,
  alt: 'Warm golden bokeh lights against a deep evening backdrop',
  objectPosition: 'center center',
};

/**
 * Real on-ground SHETTIYAR GROUP event photographs served from `public/seed-drive/`.
 * Centralised here so any image can be swapped with new client photography in one place.
 */
export const liveEventPhotos = {
  corporateSummit: '/seed-drive/e4cb3c0d-589b-441c-ac1e-287be920f273.webp',
  crewBriefing: '/seed-drive/6b1ac59a-6dc1-497c-b238-44435cda151a.webp',
  crewSupervision: '/seed-drive/9a891ee8-5afd-43ce-8372-025989f67f31.webp',
  gardenBanquet: '/seed-drive/dea6aa57-9240-4d4a-849b-bcd82d62c846.webp',
  floralArchBuild: '/seed-drive/f7b5338b-edb4-46e0-bf53-26a2a171cf0a.webp',
  lawnDecorShowcase: '/seed-drive/62205772-9257-4ca1-a2b6-eb30bb27bbe1.webp',
  lampLighting: '/seed-drive/be23c4b4-961b-4e99-8461-a6e51a033741.webp',
  eveningStage: '/seed-drive/359f9142-5ee9-4240-97c2-85b3f9462f54.webp',
  stageBackdropInstall: '/seed-drive/0d8cfe3c-d945-49ed-bb3b-467c639c4386.webp',
  brandLounge: '/seed-drive/2b9d83e8-f060-44e9-b801-e8fdd23e0933.webp',
  mallActivation: '/seed-drive/3d3487cb-d262-42e6-902e-73fa5705c2a9.webp',
  promoCampaigns: '/seed-drive/273770bb-915d-4a07-af70-176b2adaaa4a.webp',
  fashionDesk: '/seed-drive/1b716c63-fbc7-4248-9832-f4170baf5071.webp',
};

export const media = {
  heroBackground: heroMediaConfig.src,
  heroBokeh,
  heroBanquet,
  weddingArch,
  candlelitTable,
  eveningReception,
  engagementStage,
  hangingLights,
  champagnePour,
  corporateBanquet,
  cocktailReception,
  floralCandles,
  whiteFloralHall,
  culturalMandap,
  birthdayDinner,
  goldSilkBackdrop,
  ...liveEventPhotos,
};
