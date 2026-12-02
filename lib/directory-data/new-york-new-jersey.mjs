const reviewedOn = '2026-11-30'

function worshipProfile(address, name = 'Google Maps · Ficha pública de culto') {
  return {
    name,
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Iglesia La Luz del Mundo ${address}`)}`,
  }
}

function streetPoint(osmObject, latitude, longitude) {
  return {
    latitude, longitude, precision: 'street', position_attribution: 'osm',
    source: { name: 'OpenStreetMap · Referencia de calle', url: `https://www.openstreetmap.org/${osmObject}` },
  }
}

function localityPoint(id, latitude, longitude) {
  return {
    latitude, longitude, precision: 'locality', position_attribution: 'geonames',
    source: { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` },
  }
}

function recording(id, label, url, reviewed_on = reviewedOn) {
  return { id, label, url, kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on }
}

const queensPage = 'https://www.facebook.com/lldmqueensny/'
const brooklynArchive = 'https://www.facebook.com/lldmbrooklynny/reels/'
const uniondaleArchive = 'https://www.facebook.com/lldmuniondaleny/live/'

const recordingsByCongregation = {
  'us-ny-queens': [
    recording('us-ny-queens-si-oscura-recording', 'Grabación · Si oscura fue mi vida',
      'https://www.facebook.com/reel/1267214942190093/'),
    recording('us-ny-queens-cada-paso-recording', 'Grabación · Cada paso',
      'https://www.facebook.com/reel/874159551765934/'),
  ],
  'us-ny-brooklyn-sunset-park': [
    recording('us-ny-brooklyn-santa-cena-recording', 'Grabación · Santa Cena 2026',
      'https://www.facebook.com/reel/1531440718184444/'),
    recording('us-ny-brooklyn-greeting-recording', 'Grabación · Saludo de Año Nuevo',
      'https://www.facebook.com/watch/?v=1587734792417498'),
  ],
  'us-ny-bay-shore': [
    recording('us-ny-bay-shore-gratitude-recording', 'Grabación · Toda mi gratitud',
      'https://www.facebook.com/reel/1015368990869825/'),
    recording('us-ny-bay-shore-marina-recording', 'Grabación · Coro en Bay Shore',
      'https://www.facebook.com/watch/?v=935848436168437'),
  ],
  'us-ny-uniondale': [
    recording('us-ny-uniondale-choir-recording', 'Grabación · Coro · 21 nov. 2026',
      'https://www.facebook.com/reel/2311421386319021/'),
    recording('us-ny-uniondale-roosevelt-recording', 'Grabación · Coro en Roosevelt Field',
      'https://www.facebook.com/reel/2414132349393199/', '2026-12-03'),
  ],
}

const publisherSources = {
  'us-ny-queens': { name: 'Congregación de Queens · Dirección publicada', url: queensPage },
  'us-ny-brooklyn-sunset-park': { name: 'Congregación de Brooklyn · Archivo', url: brooklynArchive },
  'us-ny-bay-shore': { name: 'Congregación de Bay Shore · Archivo', url: 'https://www.facebook.com/lldmbayshore/reels/' },
  'us-ny-uniondale': { name: 'Congregación de Uniondale · Archivo', url: uniondaleArchive },
}

export function withNewYorkRecordings(church) {
  const recordings = recordingsByCongregation[church.slug]
  if (!recordings) return church

  return {
    ...church,
    destinations: [...church.destinations, ...recordings],
    sources: [
      ...church.sources,
      publisherSources[church.slug],
      ...recordings.map(({ label, url }) => ({ name: label, url })),
    ],
  }
}

const venues = [
  {
    slug: 'us-ny-albany', name: 'Albany', locality: 'Albany',
    address: '373 Central Ave, Albany, NY 12206',
    point: streetPoint('way/204569750', 42.6665272, -73.7740690),
    sources: [
      worshipProfile('373 Central Ave Albany New York'),
      { name: 'Chamber of Commerce · Sede de Albany', url: 'https://www.chamberofcommerce.com/business-directory/new-york/albany/church/2015324908-iglesia-la-luz-del-mundo' },
    ],
  },
  {
    slug: 'us-ny-bay-shore', name: 'Bay Shore', locality: 'Bay Shore',
    address: '66 Candlewood Rd, Bay Shore, NY 11706',
    point: streetPoint('way/324629782', 40.7704970, -73.2730431),
    sources: [
      { name: 'Congregación de Bay Shore · Dirección publicada', url: 'https://www.facebook.com/lldmbayshore/' },
      worshipProfile('66 Candlewood Rd Bay Shore New York'),
      { name: 'Chamber of Commerce · Sede de Bay Shore', url: 'https://www.chamberofcommerce.com/business-directory/new-york/bay-shore/church/2025473678-iglesia-la-luz-del-mundo' },
    ],
  },
  {
    slug: 'us-ny-buffalo', name: 'Buffalo', locality: 'Buffalo',
    address: '1092 Walden Ave, Buffalo, NY 14211',
    point: streetPoint('node/8457901802', 42.9072815, -78.7955861),
    sources: [
      worshipProfile('1092 Walden Avenue Buffalo New York'),
      { name: 'MapQuest · Ficha pública en Buffalo', url: 'https://www.mapquest.com/us/new-york/la-luz-del-mundo-818835209' },
    ],
  },
  {
    slug: 'us-ny-rochester-dewey', name: 'Rochester · Avenida Dewey', locality: 'Rochester',
    address: '1446 Dewey Ave, Rochester, NY 14615',
    point: streetPoint('node/8785894768', 43.1931649, -77.6386399),
    sources: [
      { name: 'Congregación de Rochester · Dirección publicada', url: 'https://www.facebook.com/people/La-Luz-Del-Mundo-Rochester-NY/100088758297653/' },
      { name: 'Ficha pública · Congregación de Rochester', url: 'https://www.findglocal.com/US/Rochester/108173218828249/La-Luz-Del-Mundo-Rochester-NY' },
      worshipProfile('1446 Dewey Ave Rochester New York'),
    ],
  },
  {
    slug: 'us-ny-uniondale', name: 'Uniondale', locality: 'Uniondale',
    point: localityPoint(5141927, 40.70038, -73.59291),
    sources: [],
    destinations: [{
      id: 'us-ny-uniondale-broadcasts', label: 'Canal de transmisiones · Facebook',
      kind: 'channel', provider: 'facebook', url: uniondaleArchive, state: 'unknown', reviewed_on: '2026-12-03',
    }],
  },
  {
    slug: 'us-nj-hamilton', name: 'Hamilton Square', locality: 'Hamilton Square',
    point: localityPoint(5098781, 40.22733, -74.65321),
    sources: [
      worshipProfile('3632 Nottingham Way Hamilton New Jersey', 'Google Maps · Ficha en Nottingham Way'),
      worshipProfile('1603 S Broad St Hamilton New Jersey', 'Google Maps · Ficha en Broad Street'),
    ],
  },
  {
    slug: 'us-nj-jersey-city', name: 'Jersey City', locality: 'Jersey City',
    address: '11 Paterson St, Jersey City, NJ 07307',
    point: streetPoint('way/11632747', 40.7505035, -74.0469490),
    sources: [
      worshipProfile('11 Paterson St Jersey City NJ'),
      { name: 'LLDM News · Congregación en Jersey City', url: 'https://lldmnews.com/4408-2/' },
    ],
  },
  {
    slug: 'us-nj-pleasantville', name: 'Pleasantville', locality: 'Pleasantville',
    point: streetPoint('way/11579948', 39.3978970, -74.5254620),
    sources: [worshipProfile('206 N 4th St Pleasantville New Jersey')],
  },
]

export const newYorkNewJerseyCongregations = venues.map(({ point: { source, ...point }, sources, destinations = [], ...venue }) => withNewYorkRecordings({
  country_code: 'US', region: venue.slug.startsWith('us-ny-') ? 'Nueva York, EE. UU.' : 'Nueva Jersey, EE. UU.',
  time_zone: 'America/New_York', reviewed_on: reviewedOn, ...venue, ...point,
  sources: [...sources, source], schedules: [], destinations,
}))

export const newYorkBroadcasts = [
  {
    publisher: 'La Luz del Mundo · Nueva York',
    ...recording('lldm-new-york-new-rochelle-choir-recording', 'Grabación · Coro en New Rochelle',
      'https://www.facebook.com/reel/2545813395908960/'),
  },
  {
    publisher: 'La Luz del Mundo · Nueva York',
    ...recording('lldm-new-york-veterans-parade-recording', 'Grabación · Desfile del Día de los Veteranos',
      'https://www.facebook.com/watch/?v=1143988714993183'),
  },
]
