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
    recordings: [
      {
        id: 'national-city-may-2026-recording',
        provider: 'facebook',
        kind: 'watch',
        url: 'https://www.facebook.com/reel/1309414488028619/',
        label: 'Ver grabación · 25 may. 2026',
        state: 'ended',
        reviewed_on,
      },
      {
        id: 'national-city-august-2016-recording',
        provider: 'facebook',
        kind: 'watch',
        url: 'https://www.facebook.com/100067185921653/videos/1098533826893874',
        label: 'Grabación · 10 ago. 2016',
        state: 'ended',
        reviewed_on,
      },
    ],
  },
  {
    slug: 'us-az-phoenix', name: 'Phoenix · Laurel', locality: 'Phoenix', region: 'Arizona, EE. UU.',
    address: '1206 N Laurel Ave, Phoenix, AZ 85007', latitude: 33.46065, longitude: -112.09243,
    time_zone: 'America/Phoenix',
    evidence: { name: 'Sitio de la congregación', url: phoenixSite }, site: phoenixSite,
    page: 'https://www.facebook.com/lldmphx/',
    schedules: [{ id: 'phoenix-sunday-school', weekday: 7, time: '10:00', name: 'Escuela dominical' }],
    recordings: [{
      id: 'us-az-phoenix-centennial-recording', label: 'Grabación · Centenario en Phoenix',
      url: 'https://www.facebook.com/reel/1002565845892094/', kind: 'watch',
      provider: 'facebook', state: 'ended', reviewed_on,
    }],
  },
  {
    slug: 'us-tx-houston-central', name: 'Houston · Central', locality: 'Houston', region: 'Texas, EE. UU.',
    address: '8312 Eastex Fwy, Houston, TX 77093', latitude: 29.83551, longitude: -95.33328,
    time_zone: 'America/Chicago',
    evidence: { name: 'Contacto de la congregación', url: houstonSite }, site: 'https://lldmhoustoncentral.org/',
    page: 'https://www.facebook.com/lldmhouston/',
    viewingPage: null,
    youtube: 'https://www.youtube.com/channel/UC0pWIUTOqVky7m32bOYkwgQ',
    schedules: [
      { id: 'houston-sunday-morning', weekday: 7, time: '10:00', name: 'Servicio dominical' },
      { id: 'houston-sunday-evening', weekday: 7, time: '17:00', name: 'Servicio dominical' },
    ],
  },
]

export const additionalCongregations = [
  ...usVenues.map(({ evidence, site, page, youtube, viewingPage = page, recordings = [], schedules = [], ...venue }) => ({
    ...venue, country_code: 'US', precision: 'street', reviewed_on,
    sources: [
      evidence,
      { name: 'Página de la congregación', url: page },
      {
        name: 'Geocodificador del Censo de EE. UU.',
        url: `https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=${encodeURIComponent(venue.address)}&benchmark=Public_AR_Current&format=json`,
      },
      ...(youtube ? [
        { name: 'Canal de YouTube de la congregación', url: youtube },
        { name: 'Horario dominical · 12 dic. 2026', url: site },
      ] : []),
      ...recordings.map(({ label, url }) => ({ name: label, url })),
    ],
    schedules,
    destinations: [
      ...recordings,
      ...(youtube ? [{
        id: venue.slug + '-youtube', provider: 'youtube', kind: 'channel', url: youtube,
        label: 'Canal de YouTube', state: 'unknown', reviewed_on: '2026-12-12',
      }] : []),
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
]
