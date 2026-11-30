const reviewedOn = '2026-11-30'

function worshipProfile(address) {
  return {
    name: 'Google Maps · Ficha pública de culto',
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Iglesia La Luz del Mundo ${address}`)}`,
  }
}

function streetPoint(way, latitude, longitude) {
  return {
    latitude, longitude, precision: 'street', position_attribution: 'osm',
    source: { name: 'OpenStreetMap · Referencia de calle', url: `https://www.openstreetmap.org/way/${way}` },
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

const venues = [
  {
    slug: 'us-ga-alma', name: 'Alma', locality: 'Alma',
    point: localityPoint(4179557, 31.53937, -82.46236),
    sources: [
      worshipProfile('1657 US-1 Alma Georgia'),
      { name: 'Congregación de Alma · Archivo', url: 'https://www.facebook.com/LLDMAlmaGeorgia/reels/' },
      { name: 'Chamber of Commerce · Sede de Alma', url: 'https://www.chamberofcommerce.com/business-directory/georgia/alma/church/2031307739-la-luz-del-mundo-the-light-of-the-world' },
    ],
    destinations: [recording('us-ga-alma-temple-recording', 'Grabación · Fachada del templo',
      'https://www.facebook.com/LLDMAlmaGeorgia/videos/1783856275658727/')],
  },
  {
    slug: 'us-ga-canton', name: 'Canton, Georgia', locality: 'Canton',
    address: '711 Waleska Rd, Canton, GA 30114',
    point: streetPoint(35621781, 34.2548257, -84.4948091),
    sources: [
      worshipProfile('711 Waleska Rd Canton Georgia'),
      { name: 'Chamber of Commerce · Sede de Canton', url: 'https://www.chamberofcommerce.com/business-directory/georgia/canton/church/2024344222-la-luz-del-mundo' },
    ],
  },
  {
    slug: 'us-ga-flowery-branch', name: 'Flowery Branch', locality: 'Flowery Branch',
    address: '5977 Spout Springs Rd, Flowery Branch, GA 30542',
    point: streetPoint(1416910113, 34.1754221, -83.9069155),
    sources: [
      worshipProfile('5977 Spout Springs Rd Flowery Branch Georgia'),
      { name: 'Registro del IRS · Congregación de Flowery Branch', url: 'https://projects.propublica.org/nonprofits/organizations/994918267' },
    ],
  },
  {
    slug: 'us-ga-gainesville', name: 'Gainesville, Georgia', locality: 'Gainesville',
    address: '2137 Spring Rd, Gainesville, GA 30504',
    point: streetPoint(9295404, 34.2845657, -83.8565496),
    sources: [
      worshipProfile('2137 Spring Rd Gainesville Georgia'),
      { name: 'Registro del IRS · Congregación de Gainesville', url: 'https://projects.propublica.org/nonprofits/organizations/843871934' },
      { name: 'Chamber of Commerce · Sede de Gainesville', url: 'https://www.chamberofcommerce.com/business-directory/georgia/gainesville/christian-church/2016247708-the-light-of-the-world' },
    ],
  },
  {
    slug: 'us-ga-lexington', name: 'Lexington, Georgia', locality: 'Lexington',
    point: localityPoint(4205541, 33.86984, -83.11182),
    sources: [
      worshipProfile('714 Washington Rd La Luz del Mundo Georgia'),
      { name: 'Chamber of Commerce · Sede de Lexington, Georgia', url: 'https://www.chamberofcommerce.com/business-directory/georgia/lexington/church/2029731749-iglesia-la-luz-del-mundo-the-light-of-the-world-church' },
    ],
  },
  {
    slug: 'us-ga-marietta', name: 'Atlanta · Marietta', locality: 'Marietta',
    address: '3050 Austell Rd SW, Marietta, GA 30008',
    point: streetPoint(1337981771, 33.8791049, -84.5887782),
    sources: [
      worshipProfile('3050 Austell Rd SW Marietta Georgia'),
      { name: 'Congregación de Atlanta · Marietta', url: 'https://www.facebook.com/lldmatlanta/' },
      { name: 'Chamber of Commerce · Sede de Marietta', url: 'https://www.chamberofcommerce.com/business-directory/georgia/marietta/church/2026852074-la-luz-del-mundo' },
    ],
  },
  {
    slug: 'us-ga-norcross', name: 'Norcross', locality: 'Norcross',
    address: '444 W Peachtree St, Norcross, GA 30071',
    point: streetPoint(9289860, 33.9385205, -84.2191485),
    sources: [
      worshipProfile('444 W Peachtree St Norcross Georgia'),
      { name: 'Congregación de Norcross · Archivo', url: 'https://www.facebook.com/LLDMNORCROSSGA/reels/' },
      { name: 'Chamber of Commerce · Sede de Norcross', url: 'https://www.chamberofcommerce.com/business-directory/georgia/norcross/christian-church/2007781292-the-light-of-the-world-la-luz-del-mundo' },
    ],
    destinations: [recording('us-ga-norcross-choir-recording', 'Grabación · Coro de Norcross',
      'https://www.facebook.com/LLDMNORCROSSGA/videos/1682098245596651/')],
  },
  {
    slug: 'us-ga-roswell', name: 'Roswell, Georgia', locality: 'Roswell',
    point: localityPoint(4219934, 34.02316, -84.36159),
    sources: [
      worshipProfile('1294 Alpharetta St Roswell Georgia'),
      { name: 'Ficha pública · Sede de Roswell, Georgia', url: 'https://bippermedia.com/churches/united-states/georgia/roswell/la-luz-del-mundo-lldm-reviews-la-luz-del-mundo-lldm-at-1294-alpharetta-st-roswell-ga-30075/' },
    ],
  },
  {
    slug: 'us-ga-savannah', name: 'Savannah', locality: 'Savannah',
    point: streetPoint(250120006, 32.0036050, -81.1096796),
    sources: [
      worshipProfile('114 Oglethorpe Professional Blvd Savannah Georgia'),
      { name: 'Chamber of Commerce · Sede de Savannah', url: 'https://www.chamberofcommerce.com/business-directory/georgia/savannah/church/2031410899-the-light-of-the-world-church-iglesia-la-luz-del-mundo' },
    ],
  },
  {
    slug: 'us-nc-charlotte', name: 'Charlotte', locality: 'Charlotte',
    address: '9645 Parkton Rd, Charlotte, NC 28215',
    point: streetPoint(1083095585, 35.2134805, -80.6808882),
    sources: [
      worshipProfile('9645 Parkton Rd Charlotte North Carolina'),
      { name: 'Centenario · Encuentro en Charlotte', url: 'https://www.lldmcentenario.org/la-gratitud-se-eleva-en-oracion-durante-el-centenario-en-charlotte-carolina-del-norte/' },
    ],
  },
  {
    slug: 'us-nc-hickory', name: 'Hickory', locality: 'Hickory',
    point: localityPoint(4470778, 35.73319, -81.3412),
    sources: [worshipProfile('1220 16th St NE Hickory North Carolina')],
  },
  {
    slug: 'us-nc-lexington', name: 'Lexington, Carolina del Norte', locality: 'Lexington',
    address: '330 N Church St, Lexington, NC 27292',
    point: streetPoint(450126491, 35.8229601, -80.2403346),
    sources: [
      { name: 'Congregación de Lexington · Dirección publicada', url: 'https://www.facebook.com/LLDMLexingtonNC/' },
      { name: 'Congregación de Lexington · Invitación de abril de 2026', url: 'https://www.facebook.com/LLDMLexingtonNC/videos/1269115871267946/' },
      worshipProfile('330 N Church St Lexington North Carolina'),
    ],
    destinations: [
      recording('us-nc-lexington-new-year-recording', 'Grabación · Saludo de Año Nuevo 2026',
        'https://www.facebook.com/LLDMLexingtonNC/videos/2314742475689515/'),
      recording('us-nc-lexington-century-invitation-recording', 'Grabación · Invitación de abril de 2026',
        'https://www.facebook.com/reel/1269115871267946/'),
    ],
  },
  {
    slug: 'us-nc-winston-salem', name: 'Winston-Salem', locality: 'Winston-Salem',
    point: localityPoint(4499612, 36.09986, -80.24422),
    sources: [worshipProfile('1538 Waughtown St Winston-Salem North Carolina')],
  },
]

export const georgiaNorthCarolinaCongregations = venues.map(({ point: { source, ...point }, sources, destinations = [], ...venue }) => ({
  country_code: 'US', region: venue.slug.startsWith('us-ga-') ? 'Georgia, EE. UU.' : 'Carolina del Norte, EE. UU.',
  time_zone: 'America/New_York', reviewed_on: reviewedOn,
  ...venue, ...point, schedules: [], destinations,
  sources: [...sources, source, ...destinations.map(({ label, url }) => ({ name: label, url }))],
}))

const positionReviews = {
  'us-nc-lumberton': {
    point: streetPoint(16744225, 34.6321342, -79.0193548),
    source: worshipProfile('1405 Carthage Rd Lumberton North Carolina'),
  },
  'us-sc-greenville': {
    point: streetPoint(571307847, 34.8481532, -82.4228202),
    source: worshipProfile('107 Queen St Greenville South Carolina'),
  },
}

export function withCarolinasPositionReview(church) {
  const review = positionReviews[church.slug]
  if (!review) return church

  const { source, ...point } = review.point
  return {
    ...church, ...point, reviewed_on: reviewedOn, sources: [...church.sources, review.source, source],
  }
}
