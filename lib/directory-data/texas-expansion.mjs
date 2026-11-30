const reviewedOn = '2026-11-30'

function worshipProfile(query) {
  return {
    name: 'Google Maps · Ficha pública de culto',
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
  }
}

function streetPoint(way, latitude, longitude, name = 'OpenStreetMap · Estimación de calle') {
  return {
    latitude, longitude, precision: 'street', position_attribution: 'osm',
    source: { name, url: `https://www.openstreetmap.org/way/${way}` },
  }
}

function localityPoint(id, latitude, longitude) {
  return {
    latitude, longitude, precision: 'locality', position_attribution: 'geonames',
    source: { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` },
  }
}

function recording(id, label, url) {
  return { id, label, url, kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn }
}

const houstonPoint = localityPoint(4699066, 29.76328, -95.36327)

const venues = [
  {
    slug: 'us-tx-sumner', name: 'Sumner', locality: 'Sumner',
    address: '9959 FM 79, Sumner, TX 75486',
    point: streetPoint(207698526, 33.74042276, -95.67480729),
    sources: [
      { name: 'La Luz del Mundo · Inauguración de la sede', url: 'https://tlotw.org/new-house-of-worship-opens-in-summer-texas/' },
      worshipProfile('La Luz del Mundo 9959 Sumner Texas'),
    ],
  },
  {
    slug: 'us-tx-arlington', name: 'Arlington', locality: 'Arlington',
    address: '5101 New York Ave, Arlington, TX 76018',
    point: streetPoint(418999342, 32.6621105, -97.0772080),
    sources: [worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Arlington Texas')],
  },
  {
    slug: 'us-tx-brownsville', name: 'Brownsville', locality: 'Brownsville',
    address: '822 E Adams St, Brownsville, TX 78520',
    point: streetPoint(69332621, 25.9047305, -97.4994364),
    sources: [
      worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Brownsville Texas'),
      { name: 'Congregación de Brownsville · Página de videos', url: 'https://www.facebook.com/lldmbrownsvilletx/live/' },
    ],
  },
  {
    slug: 'us-tx-canutillo', name: 'Canutillo', locality: 'Canutillo',
    address: '109 McKnight Rd, Canutillo, TX 79835',
    time_zone: 'America/Denver',
    point: streetPoint(17327593, 31.9373861, -106.6021914),
    sources: [
      { name: 'MapQuest · Sede de Canutillo', url: 'https://www.mapquest.com/us/texas/the-light-of-the-world-church-431941325' },
      { name: 'Chamber of Commerce · Sede de Canutillo', url: 'https://www.chamberofcommerce.com/business-directory/texas/canutillo/place-of-worship/2028885330-iglesia-la-luz-del-mundo' },
    ],
  },
  {
    slug: 'us-tx-carrollton', name: 'Carrollton', locality: 'Carrollton',
    address: '1005 Misty Ln, Carrollton, TX 75006',
    point: streetPoint(10002439, 32.9511597, -96.8764166),
    sources: [
      { name: 'Congregación de Carrollton · Dirección publicada', url: 'https://www.facebook.com/lldm.org/' },
      { name: 'Chamber of Commerce · Sede de Carrollton', url: 'https://www.chamberofcommerce.com/business-directory/texas/carrollton/church/2015849186-iglesia-la-luz-del-mundo-the-light-of-the-world-church' },
    ],
  },
  {
    slug: 'us-tx-conroe', name: 'Conroe', locality: 'Conroe',
    point: localityPoint(4682991, 30.31188, -95.45605),
    sources: [worshipProfile('Iglesia La Luz del Mundo 16231 FM 3083 Conroe Texas')],
  },
  {
    slug: 'us-tx-corpus-christi', name: 'Corpus Christi', locality: 'Corpus Christi',
    address: '3757 Up River Rd, Corpus Christi, TX 78408',
    point: streetPoint(1145541224, 27.7976374, -97.4350297),
    sources: [
      worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Corpus Christi Texas'),
      { name: 'Chamber of Commerce · Sede de Corpus Christi', url: 'https://www.chamberofcommerce.com/business-directory/texas/corpus-christi/place-of-worship/2014429587-iglesia-la-luz-del-mundo-the-light-of-the-world-church' },
      { name: 'Congregación de Corpus Christi · Página de videos', url: 'https://www.facebook.com/LLDMCorpusChristiTexas/live/' },
    ],
  },
  {
    slug: 'us-tx-el-paso-idalia', name: 'El Paso · Idalia', locality: 'El Paso',
    address: '3130 Idalia Ave, El Paso, TX 79930',
    time_zone: 'America/Denver',
    point: streetPoint(17340605, 31.8039424, -106.4578227),
    sources: [
      { name: 'Chamber of Commerce · Sede de El Paso', url: 'https://www.chamberofcommerce.com/united-states/texas/el-paso/church/2002359224-la-luz-del-mundo' },
      { name: 'LLDM · Reportaje de la congregación en El Paso', url: 'https://www.lldmcentenario.org/pasos-de-fe-en-rossi-park-el-evangelio-resuena-con-fuerza-en-el-centenario-de-la-luz-del-mundo/' },
      { name: 'Congregación de El Paso · Página de videos', url: 'https://www.facebook.com/lldmelpasotexas/live/' },
    ],
  },
  {
    slug: 'us-tx-fort-worth', name: 'Fort Worth', locality: 'Fort Worth',
    address: '1409 Thrall St, Fort Worth, TX 76105',
    point: streetPoint(499096929, 32.7301523, -97.2830552),
    sources: [
      worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Fort Worth Texas'),
      { name: 'Ficha pública · Congregación de Fort Worth', url: 'https://www.findglocal.com/US/Fort-Worth/227399491002428/La-Luz-del-Mundo-Fort-Worth%2C-Texas' },
    ],
    destinations: [recording('us-tx-fort-worth-greeting-recording', 'Grabación · Saludo de Año Nuevo 2025',
      'https://www.facebook.com/lldmfw/videos/3925340804400933/')],
  },
  {
    slug: 'us-tx-garland-centerville', name: 'Garland · Centerville', locality: 'Garland',
    point: streetPoint(659159579, 32.88102465, -96.61744125127444, 'OpenStreetMap · Lugar de culto'),
    sources: [worshipProfile('La Luz Del Mundo 1002 E Centerville Rd Garland Texas')],
  },
  {
    slug: 'us-tx-harlingen', name: 'Harlingen', locality: 'Harlingen',
    address: '402 E Jackson Ave, Harlingen, TX 78550',
    point: streetPoint(569807897, 26.1928610, -97.6921726),
    sources: [
      worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Harlingen Texas'),
      { name: 'MapQuest · Sede de Harlingen', url: 'https://www.mapquest.com/us/texas/iglesia-la-luz-del-mundo-447952463' },
    ],
  },
  {
    slug: 'us-tx-houston-champions', name: 'Houston · Champions', locality: 'Houston',
    point: houstonPoint,
    sources: [{ name: 'Congregación de Champions · Dirección publicada', url: 'https://www.facebook.com/lldmhoustonchampions/' }],
    destinations: [recording('us-tx-houston-champions-greeting-recording', 'Grabación · Saludo de Champions',
      'https://www.facebook.com/lldmhoustonchampions/videos/698846799356727/')],
  },
  {
    slug: 'us-tx-houston-humble', name: 'Houston · Humble', locality: 'Houston',
    point: houstonPoint,
    sources: [
      { name: 'Congregación de Humble · Dirección publicada', url: 'https://www.facebook.com/people/La-Luz-del-Mundo-HumbleTexas/100064870892372/' },
      worshipProfile('Iglesia La Luz Del Mundo 14341 Lee Road Humble Texas'),
    ],
  },
  {
    slug: 'us-tx-irving', name: 'Irving', locality: 'Irving',
    address: '1301 Burris Price Ct, Irving, TX 75061',
    point: streetPoint(362875841, 32.8275310, -96.9427710),
    sources: [worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Irving Texas')],
    destinations: [recording('us-tx-irving-greeting-recording', 'Grabación · 7 may. 2025',
      'https://www.facebook.com/lldmirvingtx/videos/1374905320221655/')],
  },
  {
    slug: 'us-tx-laredo', name: 'Laredo', locality: 'Laredo',
    address: '2706 San Eduardo Ave, Laredo, TX 78040',
    point: streetPoint(31846762, 27.5237157, -99.5016646),
    sources: [
      worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Laredo Texas'),
      { name: 'Congregación de Laredo · Dirección publicada', url: 'https://www.facebook.com/LLDMLaredoTx/' },
    ],
  },
  {
    slug: 'us-tx-midland', name: 'Midland', locality: 'Midland',
    point: localityPoint(5526337, 31.99735, -102.07791),
    sources: [worshipProfile('Iglesia La Luz del Mundo 3201 W Wall St Midland Texas')],
  },
  {
    slug: 'us-tx-mission', name: 'Mission', locality: 'Mission',
    point: localityPoint(4711725, 26.21591, -98.32529),
    sources: [
      worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Mission Texas'),
      { name: 'Congregación de Mission · Página de videos', url: 'https://www.facebook.com/61588346656018/live/' },
    ],
  },
  {
    slug: 'us-tx-pasadena', name: 'Pasadena, Texas', locality: 'Pasadena',
    address: '306 Llano St, Pasadena, TX 77504',
    point: streetPoint(15457216, 29.6539771, -95.2055747),
    sources: [
      worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Pasadena Texas'),
      { name: 'Chamber of Commerce · Sede de Pasadena', url: 'https://www.chamberofcommerce.com/business-directory/texas/pasadena/place-of-worship/2016352537-the-light-of-the-world-iglesia-la-luz-del-mundo' },
      { name: 'Congregación de Pasadena · Página de videos', url: 'https://www.facebook.com/laluzdelmundopasadenatx/live/' },
    ],
  },
  {
    slug: 'us-tx-victoria', name: 'Victoria', locality: 'Victoria',
    point: localityPoint(4739157, 28.80527, -97.0036),
    sources: [
      worshipProfile('Iglesia La Luz del Mundo Columna y Apoyo Victoria Texas'),
      { name: 'Congregación de Victoria · Página de videos', url: 'https://www.facebook.com/LLDMVictoriaTx/live/' },
    ],
  },
  {
    slug: 'us-tx-waco', name: 'Waco', locality: 'Waco',
    point: localityPoint(4739526, 31.54933, -97.14667),
    sources: [
      { name: 'Ficha pública · Congregación de Waco', url: 'https://www.findglocal.com/US/Waco/107303321808285/La-Luz-del-Mundo-Waco%2C-Texas' },
      { name: 'Congregación de Waco · Dirección publicada', url: 'https://www.facebook.com/lldmwaco/' },
    ],
    destinations: [recording('us-tx-waco-district-greeting-recording', 'Grabación · Saludo del Distrito 4',
      'https://www.facebook.com/lldmwaco/videos/829310574481172/')],
  },
]

export const texasExpansionCongregations = venues.map(({ point: { source, ...point }, sources, destinations = [], ...venue }) => ({
  country_code: 'US', region: 'Texas, EE. UU.', time_zone: 'America/Chicago', reviewed_on: reviewedOn,
  schedules: [], ...venue, ...point, destinations,
  sources: [
    ...sources,
    source,
    ...destinations.map(({ label, url }) => ({ name: label, url })),
  ],
}))

export const houstonCanalRecordings = [
  recording('us-tx-houston-canal-aprisco-recording', 'Grabación · Seguro se haya el Aprisco',
    'https://www.facebook.com/lldmcanalhouston/videos/33353431520937671/'),
  recording('us-tx-houston-canal-centenario-recording', 'Grabación · Celebración del Centenario',
    'https://www.facebook.com/lldmcanalhouston/videos/1434834301123766/'),
]

export const texasBroadcasts = [
  {
    publisher: 'La Luz del Mundo · Dallas',
    ...recording('lldm-dallas-december-greeting-recording', 'Grabación · 8 dic. 2025',
      'https://www.facebook.com/IglesiaLLDMDallasTX/videos/1638787750866644/'),
  },
]
