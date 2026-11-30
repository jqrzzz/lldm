const reviewed_on = '2026-11-30'

const nationalCityPage = 'https://www.facebook.com/lldmnationalcity/'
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
  ['sv-san-salvador-belen', 'San Salvador · Belén', 'San Salvador', 'El Salvador', 'SV', 13.68935, -89.18718, 'America/El_Salvador', 3583361,
    'https://www.facebook.com/laluzdelmundobelen/'],
  ['cr-siquirres', 'Siquirres', 'Siquirres', 'Limón, Costa Rica', 'CR', 10.09748, -83.50659, 'America/Costa_Rica', 3621440,
    'https://www.facebook.com/lldmsiquirres/'],
  ['ar-buenos-aires', 'Buenos Aires', 'Buenos Aires', 'Argentina', 'AR', -34.61315, -58.37723, 'America/Argentina/Buenos_Aires', 3435910,
    'https://www.facebook.com/lldm.buenosairesarg/'],
  ['gq-malabo', 'Malabo', 'Malabo', 'Guinea Ecuatorial', 'GQ', 3.75578, 8.78166, 'Africa/Malabo', 2309527,
    'https://www.facebook.com/people/La-Luz-Del-Mundo-Malabo-Guinea-Ecuatorial-Africa/100064780990674/',
    'https://www.lldmcentenario.org/centenario-africa/'],
]

export const additionalCongregations = [
  ...usVenues.map(({ evidence, site, page, viewingPage = page, ...venue }) => ({
    ...venue, country_code: 'US', precision: 'street', reviewed_on,
    sources: [
      evidence,
      { name: 'Página de la congregación', url: page },
      {
        name: 'Geocodificador del Censo de EE. UU.',
        url: `https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=${encodeURIComponent(venue.address)}&benchmark=Public_AR_Current&format=json`,
      },
    ],
    schedules: [],
    destinations: [
      ...(viewingPage ? [facebook(venue.slug, viewingPage)] : []),
      ...(site ? [{ id: `${venue.slug}-site`, provider: 'website', kind: 'official_site', url: site, state: 'unknown' }] : []),
    ],
  })),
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
