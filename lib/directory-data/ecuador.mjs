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
const duranReading = recording('ec-duran-reading-recording',
  'https://www.facebook.com/reel/1870751417278618/', 'Extracto · Lectura en Durán')
const duranHymn = recording('ec-duran-children-hymn-recording',
  'https://www.facebook.com/100083037106921/videos/412159284519004/', 'Grabación · Canto «Un grande honor»')
const duranYearEnd = recording('ec-duran-year-end-2022-recording',
  'https://www.facebook.com/100083037106921/videos/688906166225348/', 'Grabación · Fin de año 2022–2023')
const esmeraldasRecording = recording('ec-esmeraldas-public-clip',
  'https://www.facebook.com/reel/1111703003497901/', 'Grabación · Esmeraldas')
const esmeraldasGathering = recording('ec-esmeraldas-gathering-recording',
  'https://www.facebook.com/reel/340691551857740/', 'Grabación · Reunión en Esmeraldas')
const guayaquilRecording = recording('ec-guayaquil-sunday-school-excerpt',
  'https://www.facebook.com/reel/1442604274595111/', 'Extracto · Escuela dominical')
const machalaRecording = recording('ec-machala-24-greeting-recording',
  'https://www.facebook.com/BereaInterEcuador/videos/445275496221745/', 'Grabación · Saludo de Machala')

export const ecuadorCongregations = [
  {
    slug: 'ec-azuay-cuenca', name: 'Cuenca', locality: 'Cuenca', region: 'Azuay, Ecuador',
    address: '4X2F+7W5, Cuenca, Ecuador',
    point: street(553313561, -2.8991039, -79.0251071),
    sources: [
      { name: 'Congregación de Cuenca · Información pública', url: 'https://www.facebook.com/102738781259144/about/' },
      { name: 'Google Maps · Ficha pública en Venezuela', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Cuenca+Azuay+Ecuador' },
    ],
  },
  {
    slug: 'ec-cotopaxi-la-mana', name: 'La Maná', locality: 'La Maná', region: 'Cotopaxi, Ecuador',
    address: '3Q7G+8Q, La Maná, Ecuador',
    point: street(363953861, -0.936799, -79.2232263),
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
      { name: 'Congregación de Esmeraldas · Reunión', url: esmeraldasGathering.url },
    ],
    destinations: [esmeraldasRecording, esmeraldasGathering],
  },
  {
    slug: 'ec-guayas-daule', name: 'Daule', locality: 'Daule', region: 'Guayas, Ecuador',
    address: '42VC+R6, Daule, Ecuador',
    point: street(107496205, -1.85536963, -79.97944366),
    sources: [
      { name: 'Congregación de Daule · Información pública', url: 'https://www.facebook.com/profile.php?id=61553993949745&sk=about_contact_and_basic_info' },
      { name: 'Google Maps · Ficha pública en Atahualpa', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Atahualpa+Daule+Ecuador' },
    ],
  },
  {
    slug: 'ec-guayas-duran', name: 'Durán', locality: 'Durán', region: 'Guayas, Ecuador',
    point: locality(3658192, -2.16919, -79.83987),
    sources: [
      { name: 'LLDM News · Reportaje de la congregación', url: 'https://lldmnews.com/4915-2/' },
      { name: 'Congregación de Durán · Información pública', url: 'https://www.facebook.com/p/Iglesia-La-Luz-Del-Mundo-Dur%C3%A1n-100083037106921/' },
      { name: 'Congregación de Durán · Grabación', url: duranReading.url },
      { name: 'Congregación de Durán · Canto', url: duranHymn.url },
      { name: 'Congregación de Durán · Fin de año 2022–2023', url: duranYearEnd.url },
    ],
    destinations: [duranReading, duranHymn, duranYearEnd],
  },
  {
    slug: 'ec-guayas-guayaquil', name: 'Guayaquil', locality: 'Guayaquil', region: 'Guayas, Ecuador',
    address: 'R32G+V9Q, Guayaquil, Ecuador',
    point: street(31098110, -2.19793079, -79.92405339),
    sources: [
      { name: 'Congregación de Guayaquil · Información pública', url: 'https://www.facebook.com/IglesiaEcuado/' },
      { name: 'LLDM News · Reportaje en Guayaquil', url: 'https://lldmnews.com/4165-2/' },
      { name: 'Google Maps · Ficha pública de culto con sitio denominacional', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Guayaquil+Central+Ecuador&query_place_id=ChIJ58rbl_xxLZARC5ppybl3xL0' },
      { name: 'Congregación Guayaquil Central · Escuela dominical', url: guayaquilRecording.url },
    ],
    destinations: [guayaquilRecording],
  },
  {
    slug: 'ec-loja', name: 'Loja', locality: 'Loja', region: 'Loja, Ecuador',
    address: '2QHP+GJP, Loja, Ecuador',
    point: street(131158486, -3.971153, -79.2132817),
    sources: [
      { name: 'Congregación de Loja · Información pública', url: 'https://www.facebook.com/100075739489767/about/' },
      { name: 'Google Maps · Ficha pública en Avenida Pablo Palacio', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Loja+Avenida+Pablo+Palacio+Ecuador' },
      { name: 'La Luz del Mundo Ecuador · Página nacional', url: 'https://www.facebook.com/LldmEcuador/' },
    ],
  },
  {
    slug: 'ec-los-rios-babahoyo', name: 'Babahoyo', locality: 'Babahoyo', region: 'Los Ríos, Ecuador',
    address: '5FRQ+CP7, Babahoyo, Ecuador',
    point: street(1237299738, -1.8089993, -79.5105571),
    sources: [{ name: 'Google Maps · Ficha de culto con sitio denominacional', url: 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+Columna+y+Apoyo+de+la+Verdad+Babahoyo+Ecuador&query_place_id=ChIJJdlBU_kpLZARhAUQTU4GTuI' }],
  },
  {
    slug: 'ec-los-rios-quevedo', name: 'Quevedo', locality: 'Quevedo', region: 'Los Ríos, Ecuador',
    address: '2G6H+PP2, Quevedo, Ecuador',
    point: street(168150180, -0.9883777, -79.4707833),
    sources: [
      { name: 'Congregación de Quevedo · Información pública', url: 'https://www.facebook.com/people/La-luz-del-Mundo-Quevedo-Ecuador/61589056033479/' },
      { name: 'Google Maps · Ficha pública en Quevedo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Quevedo+Ecuador' },
      { name: 'LLDM News · Reportaje de la congregación', url: 'https://lldmnews.com/5136-2/' },
    ],
  },
  {
    slug: 'ec-orellana-el-coca', name: 'El Coca', locality: 'Puerto Francisco de Orellana', region: 'Orellana, Ecuador',
    address: 'H262+MW2, Puerto Francisco de Orellana, Ecuador',
    point: street(87105545, -0.43836301, -76.99772975),
    sources: [
      { name: 'LLDM News · Congregación de El Coca', url: 'https://lldmnews.com/3794-2/' },
      { name: 'LLDM News · Bautismos en El Coca', url: 'https://lldmnews.com/2375-2/' },
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+El+Coca+Puerto+Francisco+de+Orellana+Ecuador&query_place_id=ChIJPcq6trK615ER7FvoNBYH704' },
    ],
  },
  {
    slug: 'ec-pichincha-quito-guamani', name: 'Quito · Guamaní', locality: 'Guamaní', region: 'Pichincha, Ecuador',
    address: 'MF45+W2P, Quito, Ecuador',
    point: street(334811462, -0.34266177, -78.54230401),
    sources: [{ name: 'Congregación de Guamaní · Información pública', url: 'https://www.facebook.com/lldmlaindependencia/about_contact_and_basic_info/' }],
  },
  {
    slug: 'ec-tungurahua-ambato', name: 'Ambato', locality: 'Ambato', region: 'Tungurahua, Ecuador',
    address: 'PCWC+3J, Ambato, Ecuador',
    point: street(108880878, -1.2549942, -78.5781657),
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
    publisher: ecuadorPublisher,
    ...recording('lldm-ecuador-benevolence-reflection', 'https://www.facebook.com/reel/1595684665927995/', 'Reflexión · Benevolencia'),
  },
  {
    id: 'lldm-ecuador-reels', publisher: ecuadorPublisher, label: 'Archivo de videos',
    url: nationalArchive, provider: 'facebook', kind: 'channel', state: 'unknown', reviewed_on: reviewedOn,
  },
]
