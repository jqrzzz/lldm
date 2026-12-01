const reviewedOn = '2026-11-30'

function worshipProfile(city) {
  return {
    name: 'Google Maps · Ficha pública de culto',
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Iglesia La Luz del Mundo Columna y Apoyo ${city} Florida`)}`,
  }
}

function recording(id, label, url) {
  return { id, label, url, kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn }
}

const miamiGreeting = recording('us-fl-miami-greeting-recording', 'Grabación · Saludo de Miami',
  'https://www.facebook.com/LLDMMIAMI18/videos/989626670679450/')
const miamiAnniversary = recording('us-fl-miami-anniversary-recording', 'Grabación · 11.º aniversario',
  'https://www.facebook.com/reel/1565512008102963/')
const orlandoOutreach = recording('us-fl-orlando-outreach-recording', 'Grabación · Evangelización en Orlando',
  'https://www.facebook.com/lldmorlandofl/videos/2062374013873028/')
const orlandoCommunity = recording('us-fl-orlando-community-recording', 'Grabación · Orlando · abr. 2020',
  'https://www.facebook.com/lldmorlandofl/videos/3135995493079189/')
const bradentonSantaCena = recording('us-fl-bradenton-santa-cena-recording', 'Grabación · Santa Cena',
  'https://www.facebook.com/reel/630039624614158/')
const bradentonMayRecording = recording('us-fl-bradenton-may-2026-recording', 'Grabación · 7 may. 2026',
  'https://www.facebook.com/reel/2668062450256044/')

const venues = [
  {
    slug: 'us-fl-bradenton', name: 'Bradenton', locality: 'Bradenton',
    civicAddress: '1202 Manatee Ave E, Bradenton, FL 34208', directions: true,
    latitude: 27.49507866, longitude: -82.55043506,
    sources: [
      { name: 'Chamber of Commerce · Sede de Bradenton', url: 'https://www.chamberofcommerce.com/business-directory/florida/bradenton/religious-institution/2024906043-la-luz-del-mundo' },
      { name: 'Ficha pública · Congregación de Bradenton', url: 'https://www.findglocal.com/US/Bradenton/123508271638579/LLDM-Bradenton%2C-FL' },
      { name: 'Congregación de Bradenton · Archivo', url: 'https://www.facebook.com/IglesiaLldmBradenton/reels/' },
      { name: 'Congregación de Bradenton · Santa Cena', url: bradentonSantaCena.url },
      { name: 'Congregación de Bradenton · 7 de mayo', url: bradentonMayRecording.url },
    ],
    destinations: [bradentonSantaCena, bradentonMayRecording],
  },
  {
    slug: 'us-fl-miami', name: 'Miami', locality: 'Miami',
    civicAddress: '815 SW 12th Ave, Miami, FL 33130', directions: true,
    latitude: 25.765700889842, longitude: -80.214379021848,
    sources: [
      { name: 'Congregación de Miami · Dirección publicada', url: 'https://www.facebook.com/LLDMMIAMI18/' },
      { name: 'Chamber of Commerce · Sede de Miami', url: 'https://www.chamberofcommerce.com/business-directory/florida/miami/church/4126710-iglesia-la-luz-del-mundo' },
      { name: 'Congregación de Miami · Saludo', url: miamiGreeting.url },
      { name: 'Congregación de Miami · Aniversario', url: miamiAnniversary.url },
    ],
    destinations: [miamiGreeting, miamiAnniversary],
  },
  {
    slug: 'us-fl-orlando', name: 'Orlando', locality: 'Orlando',
    civicAddress: '6415 Winegard Rd, Orlando, FL 32809', directions: true,
    latitude: 28.464543118056, longitude: -81.384187856682,
    sources: [
      { name: 'Congregación de Orlando · Dirección publicada', url: 'https://www.facebook.com/reel/1147127639612464/' },
      { name: 'MapQuest · Lugar de culto en Orlando', url: 'https://www.mapquest.com/us/florida/la-luz-del-mundo-iglesia-del-dios-vivo-419695963' },
      { name: 'Congregación de Orlando · Evangelización', url: orlandoOutreach.url },
      { name: 'Congregación de Orlando · Abril de 2020', url: orlandoCommunity.url },
    ],
    destinations: [orlandoOutreach, orlandoCommunity],
  },
  {
    slug: 'us-fl-lake-worth-beach', name: 'Lake Worth Beach', locality: 'Lake Worth Beach',
    civicAddress: '231 N Federal Hwy, Lake Worth Beach, FL 33460', directions: true,
    latitude: 26.618119386028, longitude: -80.052407442214,
    sources: [
      worshipProfile('West Palm Beach'),
      { name: 'Chamber of Commerce · Sede de Lake Worth Beach', url: 'https://www.chamberofcommerce.com/business-directory/florida/lake-worth/church/2015674158-iglesia-la-luz-del-mundo' },
    ],
  },
  {
    slug: 'us-fl-tampa-busch', name: 'Tampa · Busch Boulevard', locality: 'Tampa',
    civicAddress: '1919 E Busch Blvd, Tampa, FL 33612', directions: true,
    latitude: 28.032502457817, longitude: -82.437348129466,
    sources: [
      worshipProfile('Tampa'),
      { name: 'MapQuest · Sede de Busch Boulevard', url: 'https://www.mapquest.com/us/florida/iglesia-la-luz-del-mundo-inc-400721948' },
    ],
  },
  {
    slug: 'us-fl-pensacola', name: 'Pensacola', locality: 'Pensacola',
    civicAddress: '6 E Johnson Ave, Pensacola, FL 32534', directions: true,
    latitude: 30.51984856144, longitude: -87.266003616874,
    time_zone: 'America/Chicago',
    sources: [
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps?cid=8256412821436654767' },
      { name: 'Escambia County Property Appraiser · Inmueble de culto', url: 'https://gismaps.myescambia.com/arcgis/rest/services/Individual_Layers/parcels/MapServer/0/query?where=REFNUM+%3D+%2711-1S-30-1901-013-119%27&outFields=REFNUM%2COWNER%2CSITEADDR%2CZIP%2CDORCD&f=pjson&outSR=4326&returnGeometry=false' },
    ],
  },
  {
    slug: 'us-fl-quincy', name: 'Quincy', locality: 'Quincy',
    civicAddress: '2489 Pat Thomas Pkwy, Quincy, FL 32351', directions: true, censusAddressCheck: false,
    latitude: 30.549024, longitude: -84.591695,
    sources: [
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=The+Light+of+the+World+Church+2489+Pat+Thomas+Parkway+Quincy+Gadsden+Florida' },
      { name: 'Wikimedia Commons · Ubicación de la congregación', url: 'https://commons.wikimedia.org/wiki/File:La_Luz_del_Mundo,_Quincy,_Florida.jpg' },
      { name: 'OpenStreetMap · Cruce con Walsh Road', url: 'https://www.openstreetmap.org/way/10931389' },
    ],
  },
]

export const floridaCongregations = venues.map(({ civicAddress, directions, censusAddressCheck = true, sources, ...venue }) => ({
  country_code: 'US', region: 'Florida, EE. UU.', time_zone: 'America/New_York',
  precision: 'street', position_attribution: null, reviewed_on: reviewedOn, schedules: [], destinations: [],
  ...venue,
  ...(directions ? { address: civicAddress } : {}),
  sources: [
    ...sources,
    ...(censusAddressCheck ? [{
      name: 'Geocodificador del Censo de EE. UU.',
      url: `https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=${encodeURIComponent(civicAddress)}&benchmark=Public_AR_Current&format=json`,
    }] : []),
  ],
}))

export const floridaBroadcasts = [
  {
    publisher: 'La Luz del Mundo · Tampa',
    ...recording('lldm-tampa-2019-greeting-recording', 'Grabación · Saludo de 2019',
      'https://www.facebook.com/100068712634111/videos/428102994422631/'),
  },
]
