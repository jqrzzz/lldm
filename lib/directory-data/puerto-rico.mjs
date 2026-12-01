const reviewedOn = '2026-11-30'

const guayamaAnniversary = {
  id: 'pr-guayama-anniversary-recording', label: 'Grabación · Aniversario',
  url: 'https://www.facebook.com/reel/552735407912930/',
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
}
const guayamaNewYear = {
  id: 'pr-guayama-new-year-recording', label: 'Grabación · Año Nuevo 2025',
  url: 'https://www.facebook.com/reel/1576968999691609/',
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
}
const guayamaChoir = {
  id: 'pr-guayama-believe-in-jesus-recording', label: 'Grabación · Más el que cree en Jesús',
  url: 'https://www.facebook.com/LldmPuertoRico/videos/m%C3%A1s-el-que-cree-en-jes%C3%BAs-en-memoria-de-dios-estar%C3%A1/2154791964601346/',
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
}
const guayamaVisit = {
  id: 'pr-guayama-2019-visit-recording', label: 'Grabación · Recuerdo de la visita de 2019',
  url: 'https://www.facebook.com/LldmPuertoRico/videos/2565167963777085/',
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
}
const guayamaBirthday = {
  id: 'pr-guayama-2025-birthday-recording', label: 'Grabación · Aniversario de vida 2025',
  url: 'https://www.facebook.com/reel/1052007146778975/',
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
const ponceAnniversary = {
  id: 'pr-ponce-anniversary-recording', label: 'Grabación · Aniversario en Ponce',
  url: 'https://www.facebook.com/reel/1701693787373026/',
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
}

export const puertoRicoCongregations = [
  {
    slug: 'pr-guayama', name: 'Guayama', locality: 'Guayama',
    address: 'XVMM+FM, Guayama, Puerto Rico',
    latitude: 17.98358244, longitude: -66.1158129, precision: 'street', position_attribution: 'osm',
    sources: [
      { name: 'OpenStreetMap · Calle Enrique González', url: 'https://www.openstreetmap.org/way/22159710' },
      { name: 'Google Maps · Ficha pública en Calle Enrique González', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Calle+Enrique+Gonz%C3%A1lez+Guayama+Puerto+Rico' },
      { name: 'OpenCorporates · Registro 334021-121', url: 'https://opencorporates.com/companies/pr/334021-121' },
      { name: 'LLDM News · Reportaje de Guayama', url: 'https://lldmnews.com/2660-2/' },
      { name: 'Congregación de Guayama · Archivo', url: 'https://www.facebook.com/LldmPuertoRico/reels/' },
      { name: 'Congregación de Guayama · Grabación', url: guayamaAnniversary.url },
      { name: 'Congregación de Guayama · Año Nuevo 2025', url: guayamaNewYear.url },
      { name: 'Congregación de Guayama · Más el que cree en Jesús', url: guayamaChoir.url },
      { name: 'Congregación de Guayama · Recuerdo de la visita de 2019', url: guayamaVisit.url },
      { name: 'Congregación de Guayama · Aniversario de vida 2025', url: guayamaBirthday.url },
    ],
    destinations: [guayamaAnniversary, guayamaNewYear, guayamaChoir, guayamaVisit, guayamaBirthday],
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
      { name: 'Congregación de Ponce · Aniversario', url: ponceAnniversary.url },
    ],
    destinations: [ponceHymn, ponceGreeting, ponceAnniversary],
  },
].map(church => ({
  precision: 'locality', position_attribution: 'geonames', ...church,
  region: 'Puerto Rico', country_code: 'PR', time_zone: 'America/Puerto_Rico', reviewed_on: reviewedOn, schedules: [],
}))
