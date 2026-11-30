const reviewedOn = '2026-11-30'

function worshipProfile(query) {
  return {
    name: 'Google Maps · Ficha pública de culto',
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
  }
}

function recording(id, videoId, label) {
  return { id, label, url: `https://www.facebook.com/reel/${videoId}/`, kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn }
}

const santaMartaChoir = recording('co-santa-marta-choir-recording', '1285480342380600', 'Grabación · Ensayo del Distrito 4')
const viterboGreeting = recording('co-viterbo-greeting-recording', '1421912908997426', 'Grabación · Saludo de Viterbo')
const ocanaGreeting = recording('co-ocana-greeting-recording', '1028841718758280', 'Grabación · Saludo de Ocaña')
const marsellaBaptism = recording('co-marsella-baptism-recording', '1607882203210809', 'Grabación · Bautismos en Marsella')

const streetReviews = {
  fusagasuga: { way: 630040328, latitude: 4.34525737, longitude: -74.35720866, address: '8JWV+24, Fusagasugá, Colombia' },
  girardot: { way: 727424922, latitude: 4.30773364, longitude: -74.80219224, address: '855X+33, Girardot, Cundinamarca, Colombia' },
  palmira: { way: 414284212, latitude: 3.53692602, longitude: -76.28643565, address: 'Calle 42 #13-71, Palmira, Valle del Cauca, Colombia' },
  tulua: { way: 577838368, latitude: 4.09943197, longitude: -76.20322349, address: '3QXW+QP, Tuluá, Colombia' },
  tunja: { way: 1432325064, latitude: 5.52960017, longitude: -73.3485738, address: 'GMH2+VH, Tunja, Boyacá, Colombia' },
}

const localities = [
  ['arauca', 'Arauca', 'Arauca', [3689718, 7.08471, -70.75908],
    worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Arauca Arauca Colombia')],
  ['buenaventura', 'Buenaventura', 'Valle del Cauca', [3688451, 3.87962, -77.03105],
    worshipProfile('La Luz del Mundo Calle 3 Sur 46-43 Buenaventura Colombia'),
    { ...worshipProfile('Iglesia del Dios vivo La Luz del Mundo Buenaventura Cabal Pombo Colombia'), name: 'Google Maps · Ficha de Cabal Pombo' }],
  ['florencia', 'Florencia', 'Caquetá', [3682426, 1.61549, -75.60412],
    worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Florencia Caquetá Colombia')],
  ['fusagasuga', 'Fusagasugá', 'Cundinamarca', [3682274, 4.33646, -74.36378],
    worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Fusagasugá Cundinamarca Colombia'),
    { name: 'Congregación de Fusagasugá · Dirección publicada', url: 'https://www.facebook.com/share/1Air2N7zym/' }],
  ['girardot', 'Girardot', 'Cundinamarca', [3682028, 4.30079, -74.80754],
    worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Girardot Cundinamarca Colombia')],
  ['leticia', 'Leticia', 'Amazonas', [3676623, -4.21079, -69.93944],
    worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Leticia Amazonas Colombia')],
  ['mocoa', 'Mocoa', 'Putumayo', [3674654, 1.15284, -76.65208],
    worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Mocoa Putumayo Colombia')],
  ['palmira', 'Palmira', 'Valle del Cauca', [3673164, 3.53479, -76.29774],
    worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Palmira Valle del Cauca Colombia')],
  ['riohacha', 'Riohacha', 'La Guajira', [3670745, 11.54444, -72.90722],
    worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Riohacha La Guajira Colombia'),
    { name: 'Congregación de Riohacha', url: 'https://www.facebook.com/100069378638523/live/' }],
  ['sincelejo', 'Sincelejo', 'Sucre', [3667983, 9.3045, -75.3905],
    worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Sincelejo Sucre Colombia')],
  ['tulua', 'Tuluá', 'Valle del Cauca', [3666645, 4.08484, -76.19548],
    worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Tuluá Valle del Cauca Colombia')],
  ['tunja', 'Tunja', 'Boyacá', [3666608, 5.54481, -73.35756],
    worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Tunja Boyacá Colombia'),
    { name: 'Congregación de Tunja · Publicaciones locales', url: 'https://www.findglocal.com/CO/Tunja/104596334255647/Iglesia-la-luz-del-mundo-Tunja-Boyac%C3%A1' }],
  ['valledupar', 'Valledupar', 'Cesar', [3666304, 10.46538, -73.2531],
    worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Valledupar Cesar Colombia'),
    { name: 'Congregación de Valledupar', url: 'https://www.facebook.com/61565397434245/live/' }],
  ['villavicencio', 'Villavicencio', 'Meta', [3665900, 4.13238, -73.62564],
    worshipProfile('Iglesia La Luz del Mundo Villavicencio Carrera 12A 17-2 Colombia'),
    { name: 'ArchivoBiz · Ficha pública de Villavicencio', url: 'https://co.archivo.biz/iglesia-la-luz-del-mundo_39A' }],
  ['yopal', 'Yopal', 'Casanare', [3665688, 5.33573, -72.3939],
    worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Yopal Casanare Colombia'),
    { name: 'Congregación de Yopal · Publicaciones locales', url: 'https://www.findglocal.com/CO/Yopal/260886397106299/La-Luz-Del-Mundo-Yopal' }],
]

export const colombiaCongregations = [
  ...localities.map(([id, name, region, point, ...sources]) => ({ id, name, region, point, sources })),
  {
    id: 'santa-marta', name: 'Santa Marta', region: 'Magdalena', point: [3668605, 11.23855, -74.19427],
    sources: [
      { name: 'Congregación de Santa Marta · Archivo', url: 'https://www.facebook.com/lldm.santa.marta/reels/' },
      { name: 'Congregación de Santa Marta · Ensayo', url: santaMartaChoir.url },
    ],
    destinations: [santaMartaChoir],
  },
  {
    id: 'viterbo', name: 'Viterbo', region: 'Caldas', point: [3665851, 5.06262, -75.87189],
    sources: [
      worshipProfile('Iglesia La Luz del Mundo Viterbo Caldas Colombia'),
      { name: 'La Luz del Mundo Colombia · Saludo de Viterbo', url: viterboGreeting.url },
    ],
    destinations: [viterboGreeting],
  },
  {
    id: 'ocana', name: 'Ocaña', region: 'Norte de Santander', point: [3673662, 8.23773, -73.35604],
    sources: [{ name: 'La Luz del Mundo · Distrito 7 · Saludo de Ocaña', url: ocanaGreeting.url }],
    destinations: [ocanaGreeting],
  },
  {
    id: 'marsella', name: 'Marsella', region: 'Risaralda', point: [3675212, 4.93697, -75.73793],
    sources: [
      worshipProfile('Iglesia La Luz del Mundo Marsella Risaralda Colombia'),
      { name: 'La Luz del Mundo Colombia · Bautismos en Marsella', url: marsellaBaptism.url },
    ],
    destinations: [marsellaBaptism],
  },
].map(({ id, name, region, point: [geoId, latitude, longitude], sources, destinations = [] }) => {
  const street = streetReviews[id]
  const position = street ? {
    latitude: street.latitude, longitude: street.longitude, precision: 'street', position_attribution: 'osm',
  } : { latitude, longitude, precision: 'locality', position_attribution: 'geonames' }
  const mapSource = street
    ? { name: 'OpenStreetMap · Referencia de la calle', url: `https://www.openstreetmap.org/way/${street.way}` }
    : { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${geoId}/` }
  return {
    slug: `co-${id}`, name, locality: name, region: `${region}, Colombia`, ...position,
    ...(street?.address ? { address: street.address } : {}),
    country_code: 'CO', time_zone: 'America/Bogota', reviewed_on: reviewedOn, schedules: [],
    sources: [mapSource, ...sources], destinations,
  }
})

export const colombiaBroadcasts = [
  {
    publisher: 'La Luz del Mundo · Distrito 1 Colombia',
    ...recording('lldm-colombia-medellin-7-de-mayo-recording', '1074360033663152', 'Grabación · Saludo de 7 de Mayo'),
  },
  {
    publisher: 'La Luz del Mundo · Distrito 7 Colombia',
    ...recording('lldm-colombia-bucaramanga-norte-recording', '1319544372913754', 'Grabación · Adultos mayores en Bucaramanga Norte'),
  },
]
