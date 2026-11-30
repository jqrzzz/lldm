import { denueSource } from './mexico-venues.mjs'

const gallery = {
  name: 'La Luz del Mundo · Casas de Oración',
  url: 'https://lldm.org/casas-de-oracion/',
}
const reviewed_on = '2026-11-29'
const localSource = url => ({ name: 'Fuente local · Lugar de culto', url })

// The gallery identifies localities. Use an area point unless the venue address is corroborated.
const localities = [
  ['mx-cam-campeche', 'San Francisco de Campeche', 'Campeche, México', 'MX', 'America/Merida', [3531732, 19.84073, -90.51676]],
  ['mx-jal-puerto-vallarta', 'Puerto Vallarta', 'Jalisco, México', 'MX', 'America/Mexico_City', [3991328, 20.617, -105.23018]],
  ['mx-nay-el-capomal', 'El Capomal', 'Nayarit, México', 'MX', 'America/Mazatlan', [4015529, 21.83805, -105.12122]],
  ['mx-pue-amozoc', 'Amozoc de Mota', 'Puebla, México', 'MX', 'America/Mexico_City', [3532881, 19.04611, -98.045],
    denueSource(2, 3538874)],
  ['mx-tab-villahermosa', 'Villahermosa', 'Tabasco, México', 'MX', 'America/Mexico_City', [3514670, 17.98625, -92.93928]],
  ['mx-ver-fortin', 'Fortín de las Flores', 'Veracruz, México', 'MX', 'America/Mexico_City', [3527596, 18.90806, -97],
    denueSource(2, 4233388)],
  ['mx-ver-tuxpan', 'Tuxpan', 'Veracruz, México', 'MX', 'America/Mexico_City', [3515011, 20.95777, -97.40805]],
  ['sv-la-libertad', 'La Libertad', 'La Libertad, El Salvador', 'SV', 'America/El_Salvador', [3585157, 13.48833, -89.32222],
    localSource('https://www.tripadvisor.com/Attraction_Review-g1062757-d26585967-Reviews-Iglesia_La_Luz_Del_Mundo-La_Libertad_La_Libertad_Department.html')],
]

const usVenues = [
  ['us-ky-bowling-green', 'Bowling Green', 'Kentucky', 'America/Chicago',
    '9 W 12th Ave, Bowling Green, KY 42101', 36.99440859, -86.45131961, [
      'https://www.churchfinder.com/churches/ky/bowling-green/iglesia-del-dios-vivo-la-luz-del-mundo',
      'https://www.chamberofcommerce.com/business-directory/kentucky/bowling-green/christian-church/2005512232-the-light-of-the-world-church',
    ]],
  ['us-ut-salt-lake-city', 'Salt Lake City', 'Utah', 'America/Denver',
    '352 E Broadway, Salt Lake City, UT 84111', 40.76276981, -111.88098681, [
      'https://www.findglocal.com/US/Salt-Lake-City/243473125842996/La-Luz-Del-Mundo-Salt-Lake-City%2C-Utah.',
      'https://www.chamberofcommerce.com/business-directory/utah/salt-lake-city/christian-church/31436147-iglesia-la-luz-del-mundo',
    ]],
  ['us-va-richmond', 'Richmond', 'Virginia', 'America/New_York',
    '104 Cowardin Ave, Richmond, VA 23224', 37.51928586, -77.44943534, [
      'https://www.findglocal.com/US/Richmond/484269645054322/LLDM-Virginia',
      'https://www.chamberofcommerce.com/business-directory/virginia/richmond/place-of-worship/2008000818-iglesia-la-luz-del-mundo',
      'https://tlotw.org/temple-grand-opening-in-richmond-virginia/',
    ]],
]

const ensenadaSite = 'https://www.lldmensenada.org.mx/'

export const officialGalleryCongregations = [
  {
    slug: 'mx-chis-tapachula', name: 'Tapachula · Hermosa Provincia', locality: 'Tapachula',
    region: 'Chiapas, México', country_code: 'MX', time_zone: 'America/Mexico_City',
    latitude: 14.879834, longitude: -92.284746,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      gallery,
      { name: 'TapachulaMX · Ficha turística del templo', url: 'https://tapachulamx.com/lugar/la-luz-del-mundo/' },
      { name: 'OpenStreetMap · Templo de Tapachula', url: 'https://www.openstreetmap.org/way/388814306' },
    ],
    schedules: [], destinations: [],
  },
  {
    slug: 'mx-gto-silao', name: 'Silao', locality: 'Silao', region: 'Guanajuato, México',
    country_code: 'MX', time_zone: 'America/Mexico_City',
    address: 'Monte Sinaí 47, El Olivar, Silao, Guanajuato, México',
    latitude: 20.94878693, longitude: -101.41213532,
    precision: 'street', position_attribution: 'inegi', reviewed_on: '2026-11-30',
    sources: [
      gallery,
      denueSource(1, 1193044),
      { name: 'Google Maps · Torre de la Fe', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Monte+Sina%C3%AD+47+El+Olivar+Silao+Guanajuato+M%C3%A9xico' },
      { name: 'OpenStreetMap · Templo en Monte Sinaí', url: 'https://www.openstreetmap.org/way/1120241681' },
    ],
    schedules: [], destinations: [],
  },
  {
    slug: 'cr-limon', name: 'Limón', locality: 'Limón', region: 'Limón, Costa Rica',
    country_code: 'CR', time_zone: 'America/Costa_Rica',
    address: 'XXH2+JVP, Limón, Costa Rica',
    latitude: 9.97913369, longitude: -83.04773414,
    precision: 'street', position_attribution: 'osm', reviewed_on,
    sources: [
      gallery,
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Lim%C3%B3n+centro+El+Molino+Costa+Rica' },
      { name: 'OpenStreetMap · Calle Del Monte 2', url: 'https://www.openstreetmap.org/way/64571158' },
    ],
    schedules: [], destinations: [],
  },
  ...localities.map(([slug, name, region, country_code, time_zone, [geoId, latitude, longitude], otherSource]) => ({
    slug, name, locality: name, region, country_code, time_zone, latitude, longitude, reviewed_on,
    precision: 'locality', position_attribution: 'geonames',
    sources: [
      gallery,
      { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${geoId}/` },
      ...(otherSource ? [otherSource] : []),
    ],
    schedules: [], destinations: [],
  })),
  ...usVenues.map(([slug, name, state, time_zone, address, latitude, longitude, corroboration]) => ({
    slug, name, locality: name, region: `${state}, EE. UU.`, country_code: 'US',
    time_zone, address, latitude, longitude, reviewed_on, precision: 'street',
    sources: [
      gallery,
      ...corroboration.map(localSource),
      {
        name: 'Geocodificador del Censo de EE. UU.',
        url: `https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=${encodeURIComponent(address)}&benchmark=Public_AR_Current&format=json`,
      },
    ],
    schedules: [], destinations: [],
  })),
  {
    slug: 'mx-ensenada', name: 'Ensenada · Revolución', locality: 'Ensenada',
    region: 'Baja California, México', country_code: 'MX', time_zone: 'America/Tijuana',
    latitude: 31.87501422, longitude: -116.59730762, reviewed_on,
    address: 'Calle Mexicali 102, Revolución, 22830 Ensenada, Baja California',
    precision: 'street', position_attribution: 'inegi',
    sources: [
      gallery,
      denueSource(1, 135104),
      localSource('https://volviendoalabiblia.com.mx/iglesia/la-luz-del-mundo-colonia-revolucion/'),
      { name: 'Sitio de la iglesia en Ensenada', url: ensenadaSite },
    ],
    schedules: [],
    destinations: [{
      id: 'mx-ensenada-site', provider: 'website', kind: 'official_site', url: ensenadaSite, state: 'unknown',
    }],
  },
]
