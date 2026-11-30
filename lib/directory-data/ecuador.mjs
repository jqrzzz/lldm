const reviewedOn = '2026-11-30'
const nationalArchive = 'https://www.facebook.com/LldmEcuador/reels/'
const ecuadorPublisher = 'La Luz del Mundo · Ecuador'

function locality(id, latitude, longitude) {
  return {
    latitude, longitude, precision: 'locality', position_attribution: 'geonames',
    source: { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` },
  }
}

function street(id, latitude, longitude) {
  return {
    latitude, longitude, precision: 'street', position_attribution: 'osm',
    source: { name: 'OpenStreetMap · Referencia de la calle', url: `https://www.openstreetmap.org/way/${id}` },
  }
}

function recording(id, url, label) {
  return { id, url, label, provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: reviewedOn }
}

const ambatoRecording = recording('ec-ambato-congregation-recording',
  'https://www.facebook.com/LldmEcuador/videos/su-vida-es-testimonio-de-verdad/4455145307918840/', 'Grabación · Ambato')
const esmeraldasRecording = recording('ec-esmeraldas-public-clip',
  'https://www.facebook.com/reel/1111703003497901/', 'Grabación · Esmeraldas')
const guayaquilRecording = recording('ec-guayaquil-sunday-school-excerpt',
  'https://www.facebook.com/reel/1442604274595111/', 'Extracto · Escuela dominical')
const machalaRecording = recording('ec-machala-24-greeting-recording',
  'https://www.facebook.com/BereaInterEcuador/videos/445275496221745/', 'Grabación · Saludo de Machala')

export const ecuadorCongregations = [
  {
    slug: 'ec-azuay-cuenca', name: 'Cuenca', locality: 'Cuenca', region: 'Azuay, Ecuador',
    point: street(553313561, -2.8995337, -79.0255927),
    sources: [
      { name: 'Congregación de Cuenca · Información pública', url: 'https://www.facebook.com/102738781259144/about/' },
      { name: 'Google Maps · Ficha pública en Venezuela', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Cuenca+Azuay+Ecuador' },
    ],
  },
  {
    slug: 'ec-cotopaxi-la-mana', name: 'La Maná', locality: 'La Maná', region: 'Cotopaxi, Ecuador',
    point: locality(3655117, -0.94096, -79.22655),
    sources: [
      { name: 'LLDM News · Reportaje de la congregación', url: 'https://lldmnews.com/4488-2/' },
      { name: 'Google Maps · Ficha pública en El Carmen', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+La+Man%C3%A1+Ecuador' },
    ],
  },
  {
    slug: 'ec-el-oro-machala-24-de-septiembre', name: 'Machala · 24 de Septiembre', locality: 'Machala', region: 'El Oro, Ecuador',
    point: locality(3654533, -3.25886, -79.95876),
    sources: [
      { name: 'Congregación de 24 de Septiembre · Información pública', url: 'https://www.facebook.com/lldm24/about_contact_and_basic_info/' },
      { name: 'Berea Internacional Ecuador · Congregación de 24 de Septiembre', url: machalaRecording.url },
    ],
    destinations: [machalaRecording],
  },
  {
    slug: 'ec-esmeraldas', name: 'Esmeraldas', locality: 'Esmeraldas', region: 'Esmeraldas, Ecuador',
    point: locality(3657990, 0.9592, -79.65397),
    sources: [
      { name: 'Congregación de Esmeraldas · Información pública', url: 'https://www.facebook.com/LaLuzDelMundoEsmeraldas/about/' },
      { name: 'Congregación de Esmeraldas · Grabación', url: esmeraldasRecording.url },
    ],
    destinations: [esmeraldasRecording],
  },
  {
    slug: 'ec-guayas-daule', name: 'Daule', locality: 'Daule', region: 'Guayas, Ecuador',
    point: locality(3658501, -1.86032, -79.97683),
    sources: [{ name: 'Congregación de Daule · Información pública', url: 'https://www.facebook.com/p/Iglesia-La-Luz-del-Mundo-Daule-Ecuador-61553993949745/' }],
  },
  {
    slug: 'ec-guayas-duran', name: 'Durán', locality: 'Durán', region: 'Guayas, Ecuador',
    point: locality(3658192, -2.16919, -79.83987),
    sources: [
      { name: 'LLDM News · Reportaje de la congregación', url: 'https://lldmnews.com/4915-2/' },
      { name: 'Congregación de Durán · Información pública', url: 'https://www.facebook.com/p/Iglesia-La-Luz-Del-Mundo-Dur%C3%A1n-100083037106921/' },
    ],
  },
  {
    slug: 'ec-guayas-guayaquil', name: 'Guayaquil', locality: 'Guayaquil', region: 'Guayas, Ecuador',
    point: locality(3657509, -2.19616, -79.88621),
    sources: [
      { name: 'Congregación de Guayaquil · Información pública', url: 'https://www.facebook.com/IglesiaEcuado/' },
      { name: 'LLDM News · Reportaje en Guayaquil', url: 'https://lldmnews.com/4165-2/' },
      { name: 'Congregación Guayaquil Central · Escuela dominical', url: guayaquilRecording.url },
    ],
    destinations: [guayaquilRecording],
  },
  {
    slug: 'ec-loja', name: 'Loja', locality: 'Loja', region: 'Loja, Ecuador',
    point: street(131158486, -3.971013, -79.2128731),
    sources: [
      { name: 'Congregación de Loja · Información pública', url: 'https://www.facebook.com/100075739489767/about/' },
      { name: 'Google Maps · Ficha pública en Avenida Pablo Palacio', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Loja+Avenida+Pablo+Palacio+Ecuador' },
      { name: 'La Luz del Mundo Ecuador · Página nacional', url: 'https://www.facebook.com/LldmEcuador/' },
    ],
  },
  {
    slug: 'ec-los-rios-quevedo', name: 'Quevedo', locality: 'Quevedo', region: 'Los Ríos, Ecuador',
    point: locality(3652567, -1.02881, -79.46264),
    sources: [
      { name: 'Congregación de Quevedo · Información pública', url: 'https://www.facebook.com/people/La-luz-del-Mundo-Quevedo-Ecuador/61589056033479/' },
      { name: 'Google Maps · Ficha pública en Quevedo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Quevedo+Ecuador' },
      { name: 'LLDM News · Reportaje de la congregación', url: 'https://lldmnews.com/5136-2/' },
    ],
  },
  {
    slug: 'ec-pichincha-quito-guamani', name: 'Quito · Guamaní', locality: 'Guamaní', region: 'Pichincha, Ecuador',
    point: locality(3657629, -0.33272, -78.55486),
    sources: [{ name: 'Congregación de Guamaní · Información pública', url: 'https://www.facebook.com/lldmlaindependencia/about_contact_and_basic_info/' }],
  },
  {
    slug: 'ec-tungurahua-ambato', name: 'Ambato', locality: 'Ambato', region: 'Tungurahua, Ecuador',
    point: street(108880878, -1.2550316, -78.5791772),
    sources: [
      { name: 'La Luz del Mundo Ecuador · Congregación de Ambato', url: ambatoRecording.url },
      { name: 'Google Maps · Ficha pública en Ambato', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Ambato+Tungurahua+Ecuador' },
    ],
    destinations: [ambatoRecording],
  },
].map(({ point: { source, ...position }, sources, destinations = [], ...church }) => ({
  ...church, ...position, country_code: 'EC', time_zone: 'America/Guayaquil', reviewed_on: reviewedOn,
  sources: [source, ...sources], schedules: [], destinations,
}))

export const ecuadorBroadcasts = [
  {
    publisher: ecuadorPublisher,
    ...recording('lldm-ecuador-november-broadcast-replay', 'https://www.facebook.com/LldmEcuador/videos/2976848062707620/', 'Grabación · 2 nov. 2026 · 22 min'),
  },
  {
    publisher: ecuadorPublisher,
    ...recording('lldm-ecuador-november-replay', 'https://www.facebook.com/LldmEcuador/videos/1652478926613618/', 'Grabación · 2 nov. 2026'),
  },
  {
    publisher: ecuadorPublisher,
    ...recording('lldm-ecuador-worship-excerpt', 'https://www.facebook.com/reel/1509481031118963/', 'Extracto · Alabanza'),
  },
  {
    id: 'lldm-ecuador-reels', publisher: ecuadorPublisher, label: 'Archivo de videos',
    url: nationalArchive, provider: 'facebook', kind: 'channel', state: 'unknown', reviewed_on: reviewedOn,
  },
]
