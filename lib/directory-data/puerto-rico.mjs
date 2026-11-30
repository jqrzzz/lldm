const reviewedOn = '2026-11-30'

const guayamaAnniversary = {
  id: 'pr-guayama-anniversary-recording', label: 'Grabación · Aniversario',
  url: 'https://www.facebook.com/reel/552735407912930/',
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
}

const ponceHymn = {
  id: 'pr-ponce-hymn-recording', label: 'Grabación · En el Monte Calvario',
  url: 'https://www.facebook.com/reel/307320173943678/',
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
}

const ponceGreeting = {
  id: 'pr-ponce-greeting-recording', label: 'Grabación · Saludo de Ponce',
  url: 'https://www.facebook.com/reel/1734811670649327/',
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
}

export const puertoRicoCongregations = [
  {
    slug: 'pr-guayama', name: 'Guayama', locality: 'Guayama',
    latitude: 17.98413, longitude: -66.11378,
    sources: [
      { name: 'GeoNames · Guayama', url: 'https://www.geonames.org/4565105/' },
      { name: 'Google Maps · Ficha pública en Calle Enrique González', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Calle+Enrique+Gonz%C3%A1lez+Guayama+Puerto+Rico' },
      { name: 'OpenCorporates · Registro 334021-121', url: 'https://opencorporates.com/companies/pr/334021-121' },
      { name: 'LLDM News · Reportaje de Guayama', url: 'https://lldmnews.com/2660-2/' },
      { name: 'Congregación de Guayama · Archivo', url: 'https://www.facebook.com/LldmPuertoRico/reels/' },
      { name: 'Congregación de Guayama · Grabación', url: guayamaAnniversary.url },
    ],
    destinations: [guayamaAnniversary],
  },
  {
    slug: 'pr-ponce', name: 'Ponce', locality: 'Ponce',
    latitude: 18.01031, longitude: -66.62398,
    sources: [
      { name: 'GeoNames · Ponce', url: 'https://www.geonames.org/4566880/' },
      { name: 'Congregación de Ponce · Archivo', url: 'https://www.facebook.com/lldmponcePR/reels/' },
      { name: 'Ficha local · Publicaciones de la congregación', url: 'https://www.findglocal.com/PR/Ponce/361009224538352/La-Luz-del-Mundo-Ponce%2C-Puerto-Rico' },
      { name: 'Google Maps · Ficha pública en Ponce', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Ponce+Puerto+Rico' },
      { name: 'Congregación de Ponce · Himno', url: ponceHymn.url },
      { name: 'Congregación de Ponce · Saludo', url: ponceGreeting.url },
    ],
    destinations: [ponceHymn, ponceGreeting],
  },
].map(church => ({
  ...church, region: 'Puerto Rico', country_code: 'PR', time_zone: 'America/Puerto_Rico',
  precision: 'locality', position_attribution: 'geonames', reviewed_on: reviewedOn, schedules: [],
}))
