const reviewed_on = '2026-11-30'

const nationalCityPage = 'https://www.facebook.com/lldmnationalcity/'
const belenPage = 'https://www.facebook.com/laluzdelmundobelen/'
const belenRecording = 'https://www.facebook.com/reel/1074602314094910/'
const phoenixSite = 'https://lldmphoenix.org/'
const houstonSite = 'https://lldmhoustoncentral.org/contact-us/'

function facebook(slug, url) {
  return { id: `${slug}-facebook`, provider: 'facebook', kind: 'channel', url, state: 'unknown' }
}

const usVenues = [
  {
    slug: 'national-city', name: 'National City', locality: 'National City', region: 'California, EE. UU.',
    address: '605 E 8th St, National City, CA 91950', latitude: 32.67764, longitude: -117.10068,
    time_zone: 'America/Los_Angeles',
    evidence: { name: 'Directorio local de comercios', url: 'https://www.chamberofcommerce.com/business-directory/california/national-city/church/41476044-iglesia-la-luz-del-mundo' },
    page: nationalCityPage,
    viewingPage: null,
    recording: {
      id: 'national-city-may-2026-recording',
      provider: 'facebook',
      kind: 'watch',
      url: 'https://www.facebook.com/reel/1309414488028619/',
      label: 'Ver grabación · 25 may. 2026',
      state: 'ended',
      reviewed_on,
    },
  },
  {
    slug: 'us-az-phoenix', name: 'Phoenix · Laurel', locality: 'Phoenix', region: 'Arizona, EE. UU.',
    address: '1206 N Laurel Ave, Phoenix, AZ 85007', latitude: 33.46065, longitude: -112.09243,
    time_zone: 'America/Phoenix',
    evidence: { name: 'Sitio de la congregación', url: phoenixSite }, site: phoenixSite,
    page: 'https://www.facebook.com/lldmphx/',
  },
  {
    slug: 'us-tx-houston-central', name: 'Houston · Central', locality: 'Houston', region: 'Texas, EE. UU.',
    address: '8312 Eastex Fwy, Houston, TX 77093', latitude: 29.83551, longitude: -95.33328,
    time_zone: 'America/Chicago',
    evidence: { name: 'Contacto de la congregación', url: houstonSite }, site: 'https://lldmhoustoncentral.org/',
    page: 'https://www.facebook.com/lldmhouston/',
    viewingPage: null,
  },
]

const internationalLocalities = [
  ['cr-siquirres', 'Siquirres', 'Siquirres', 'Limón, Costa Rica', 'CR', 10.09748, -83.50659, 'America/Costa_Rica', 3621440,
    'https://www.facebook.com/lldmsiquirres/'],
]

export const additionalCongregations = [
  ...usVenues.map(({ evidence, site, page, viewingPage = page, recording, ...venue }) => ({
    ...venue, country_code: 'US', precision: 'street', reviewed_on,
    sources: [
      evidence,
      { name: 'Página de la congregación', url: page },
      {
        name: 'Geocodificador del Censo de EE. UU.',
        url: `https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=${encodeURIComponent(venue.address)}&benchmark=Public_AR_Current&format=json`,
      },
      ...(recording ? [{ name: 'Grabación de la congregación', url: recording.url }] : []),
    ],
    schedules: [],
    destinations: [
      ...(recording ? [recording] : []),
      ...(viewingPage ? [facebook(venue.slug, viewingPage)] : []),
      ...(site ? [{ id: `${venue.slug}-site`, provider: 'website', kind: 'official_site', url: site, state: 'unknown' }] : []),
    ],
  })),
  {
    slug: 'sv-san-salvador-belen',
    name: 'San Salvador · Belén',
    locality: 'San Salvador',
    region: 'El Salvador',
    country_code: 'SV',
    time_zone: 'America/El_Salvador',
    address: '5a Avenida Norte, Calle San Carlos #509, San Salvador, El Salvador',
    latitude: 13.71542369,
    longitude: -89.19276156,
    precision: 'street',
    position_attribution: 'osm',
    reviewed_on,
    sources: [
      { name: 'Dirección de la congregación', url: `${belenPage}about/` },
      { name: 'OpenStreetMap · Templo de Belén', url: 'https://www.openstreetmap.org/way/1209898775' },
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Bel%C3%A9n+San+Salvador+Calle+San+Carlos' },
      { name: 'Grabación de la congregación', url: belenRecording },
    ],
    schedules: [],
    destinations: [
      {
        id: 'sv-belen-sunday-school-baptism-recording',
        provider: 'facebook',
        kind: 'watch',
        url: belenRecording,
        label: 'Grabación · Escuela dominical y bautismos',
        state: 'ended',
        reviewed_on,
      },
      facebook('sv-san-salvador-belen', belenPage),
    ],
  },
  ...internationalLocalities.map(([
    slug, name, locality, region, country_code, latitude, longitude, time_zone, geoId, page, news,
  ]) => ({
    slug, name, locality, region, country_code, latitude, longitude, time_zone,
    precision: 'locality', position_attribution: 'geonames', reviewed_on,
    sources: [
      { name: 'Página pública de la congregación', url: page },
      { name: 'GeoNames', url: `https://www.geonames.org/${geoId}/` },
      ...(news ? [{ name: 'Centenario · Noticias regionales', url: news }] : []),
    ],
    schedules: [],
    destinations: [facebook(slug, page)],
  })),
]
