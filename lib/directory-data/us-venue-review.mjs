// Published U.S. street addresses corroborated with public worship records.
import { houstonCanalRecordings } from './texas-expansion.mjs'

const venues = [
  ['us-sc-walhalla', 'Walhalla', 'Walhalla', 'Carolina del Sur', 'America/New_York',
    '112 N Kenneth St, Walhalla, SC 29691', [34.76213207, -83.05671228], 'way/696042879',
    'https://projects.propublica.org/nonprofits/organizations/570868911', 'census',
    'https://www.facebook.com/100067101715782/videos/', null],
  ["us-tx-dallas-oak-cliff", "Dallas · Oak Cliff", "Dallas", "Texas", "America/Chicago",
    "120 N Oak Cliff Blvd, Dallas, TX 75208", [32.7460691, -96.8524213], "way/465783621", "https://oakcliff.advocatemag.com/2023/01/lldm-church/", 'census'],
  ["us-tx-lubbock", "Lubbock", "Lubbock", "Texas", "America/Chicago",
    "406 N University Ave, Lubbock, TX 79415", [33.6041004, -101.8699425], "way/466280443", "https://www.chamberofcommerce.com/business-directory/texas/lubbock/church/2003143332-la-luz-del-mundo", 'census'],
  ["us-tx-garland-first", "Garland · First Street", "Garland", "Texas", "America/Chicago",
    "2929 S First St, Garland, TX 75041", [32.8817936, -96.6315725], "way/655039666", "https://www.chamberofcommerce.com/business-directory/texas/garland/religious-institution/2026603765-la-luz-del-mundo-the-light-of-the-world", 'census'],
  ["us-tx-houston-canal", "Houston · Canal", "Houston", "Texas", "America/Chicago",
    "4719 Canal St, Houston, TX 77011", [29.7479311, -95.3259068], "way/670968442", "https://www.chamberofcommerce.com/business-directory/texas/houston/christian-church/30880907-la-luz-del-mundo", 'census', "https://www.facebook.com/lldmcanalhouston/", undefined, houstonCanalRecordings],
  ["us-tx-port-arthur", "Port Arthur", "Port Arthur", "Texas", "America/Chicago",
    "3316 TX-73, Port Arthur, TX 77642", [29.9210008, -93.9497478], "way/772565186", "https://www.mapquest.com/us/texas/la-luz-del-mundo-port-arthur-texas-652586929", "https://www.chamberofcommerce.com/business-directory/texas/port-arthur/church/31007578-church-the-light-of-the-world"],
  ["us-co-grand-junction", "Grand Junction", "Grand Junction", "Colorado", "America/Denver",
    "506 28 1/2 Rd, Grand Junction, CO 81501", [39.0782957, -108.5241665], "way/489709519", "https://www.chamberofcommerce.com/business-directory/colorado/grand-junction/church/2015890785-iglesia-la-luz-del-mundo", 'census'],
  ["us-dc-washington", "Washington D. C.", "Washington D. C.", "Distrito de Columbia", "America/New_York",
    "1222 Rhode Island Ave NE, Washington, DC 20018", [38.92372011, -76.98916709], "way/296507504",
    "https://www.google.com/maps/search/?api=1&query=Light+of+the+World+Church+1222+Rhode+Island+Ave+NE+Washington+DC",
    "https://commons.wikimedia.org/wiki/File:LLDM_Washington_DC.jpg"],
  ["us-ma-east-boston", "East Boston", "East Boston", "Massachusetts", "America/New_York",
    "130 London St, Boston, MA 02128", [42.3734592, -71.0393969], "way/831873431",
    "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+130+London+Street+East+Boston+Massachusetts",
    "https://commons.wikimedia.org/wiki/File:Iglesia_Del_Dios_Vivo_La_Luz.jpg"],
  ["us-md-silver-spring-georgia-avenue", "Silver Spring · Georgia Avenue", "Silver Spring", "Maryland", "America/New_York",
    "9300 Georgia Ave, Silver Spring, MD 20910", [39.0074547, -77.0401577], "way/643499505",
    "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Georgia+Avenue+Silver+Spring+Maryland",
    "https://commons.wikimedia.org/wiki/File:Light_of_the_World_Church_-_Iglesia_la_Luz_del_Mundo.JPG"],
  ["us-ny-brooklyn-sunset-park", "Brooklyn · Sunset Park", "Brooklyn", "Nueva York", "America/New_York",
    "5313 4th Ave, Brooklyn, NY 11220", [40.6442201, -74.0144153], "way/1022909991", "https://www.findglocal.com/US/Brooklyn/689876811128519/Iglesia-La-Luz-Del-Mundo-Brooklyn-NY", 'census'],
  ["us-ny-middletown", "Middletown", "Middletown", "Nueva York", "America/New_York",
    "275 North St, Middletown, NY 10940", [41.4530483, -74.4147055], "way/549844093", "https://www.findglocal.com/US/Middletown/1637384423156815/La-Luz-Del-Mundo-Middletown-NY", 'census'],
  ["us-nj-bridgeton", "Bridgeton", "Bridgeton", "Nueva Jersey", "America/New_York",
    "147 E Commerce St, Bridgeton, NJ 08302", [39.4288712, -75.2315288], "node/4376178093", "https://www.chamberofcommerce.com/business-directory/new-jersey/bridgeton/church/2027880153-iglesia-la-luz-del-mundo", 'census'],
  ["us-il-chicago-calle-26", "Chicago · Calle 26", "Chicago", "Illinois", "America/Chicago",
    "4201 W 26th St, Chicago, IL 60623", [41.8433657, -87.7294994], "node/354213485", "https://www.mapquest.com/us/illinois/la-luz-del-mundo-434236113", 'census'],
]

const registryLocalities = [
  ['us-in-east-chicago', 'East Chicago', 'Indiana', 'America/Chicago',
    [4919857, 41.6392, -87.45476], '273824995', 'https://lldmnews.com/3731-2/',
    {
      name: 'Lake County · Registro de inmuebles de culto',
      url: 'https://www.arcgis.com/home/item.html?id=56508803647f4fc6bd1690325a795d56',
    }],
  ['us-wi-delavan', 'Delavan', 'Wisconsin', 'America/Chicago',
    [5250399, 42.63307, -88.64371], '205766805', 'https://lldmnews.com/3415-2/'],
]

const censusStreetVenues = [
  ['us-pa-allentown', 'Allentown', 'Allentown', 'Pensilvania', 'America/New_York',
    '114 N 13th St, Allentown, PA 18102', [40.600726, -75.484702], '42077', [
    { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Allentown+Pennsylvania' },
  ]],
  ['us-pa-lancaster', 'Lancaster', 'Lancaster', 'Pensilvania', 'America/New_York',
    '148 Locust St, Lancaster, PA 17602', [40.03640496, -76.29902516], '42071', [
    { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+148+Locust+St+Lancaster+PA+17602&query_place_id=ChIJiT1HDekkxokRtfw3o7xI6iA' },
  ]],
  ['us-pa-philadelphia', 'Filadelfia', 'Philadelphia', 'Pensilvania', 'America/New_York',
    '900 W Lehigh Ave, Philadelphia, PA 19133', [39.992949, -75.146881], '42101', [
    { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+900+W+Lehigh+Ave+Philadelphia&query_place_id=ChIJ4V9ljwPIxokRNcC7ion5WoY' },
  ]],
  ['us-tn-memphis', 'Memphis', 'Memphis', 'Tennessee', 'America/Chicago',
    '3310 Raleigh Millington Rd, Memphis, TN 38128', [35.21574735, -89.92599267], '47157', [
    { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Columna+y+Apoyo+Memphis+Tennessee' },
    { name: 'LLDM News · Congregación en Memphis', url: 'https://lldmnews.com/4755-2/' },
  ]],
  ['us-tn-pegram', 'Nashville · Pegram', 'Pegram', 'Tennessee', 'America/Chicago',
    '8663 Old Charlotte Pike, Pegram, TN 37143', [36.11476773, -87.00427955], '47037', [
    { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=La+Luz+Del+Mundo+8663+Old+Charlotte+Pike+Pegram+TN' },
    { name: 'Congregación de Nashville · Archivo', url: 'https://www.facebook.com/lldmnashville/reels/' },
  ], [{
    id: 'us-tn-pegram-nashville-choir-recording', label: 'Grabación · Coro de Nashville',
    url: 'https://www.facebook.com/reel/3642835715930129/',
    provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: '2026-11-30',
  }]],
]

export const usVenueCongregations = [
  {
    slug: 'us-mn-shakopee', name: 'Shakopee', locality: 'Shakopee',
    region: 'Minnesota, EE. UU.', country_code: 'US', time_zone: 'America/Chicago',
    address: '502 1st Ave E, Shakopee, MN 55379',
    latitude: 44.799280987299, longitude: -93.520867106954,
    precision: 'street', position_attribution: null, reviewed_on: '2026-12-03',
    sources: [
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=La+Luz+Del+Mundo+502+1st+Ave+E+Shakopee+MN' },
      { name: 'LLDM News · Reportaje de la congregación', url: 'https://lldmnews.com/4597-2/' },
      { name: 'Registro del IRS · Nonprofit Explorer', url: 'https://projects.propublica.org/nonprofits/organizations/411846174' },
      { name: 'Geocodificador del Censo de EE. UU.', url: 'https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=502+1st+Ave+E%2C+Shakopee%2C+MN+55379&benchmark=Public_AR_Current&format=json' },
    ],
    schedules: [],
    destinations: [],
  },
  ...venues.map(([
    slug, name, locality, state, time_zone, address, [latitude, longitude], osmObject, venueUrl, addressCheck,
    facebook, viewingPage = facebook, recordings = [],
  ]) => ({
    slug, name, locality, region: `${state}, EE. UU.`, country_code: 'US', time_zone, address,
    latitude, longitude, precision: 'street', position_attribution: 'osm',
    reviewed_on: '2026-11-30',
    sources: [
      { name: 'OpenStreetMap · Lugar de culto', url: `https://www.openstreetmap.org/${osmObject}` },
      { name: 'Fuente local · Sede de culto', url: venueUrl },
      ...(addressCheck === 'census' ? [{
        name: 'Geocodificador del Censo de EE. UU.',
        url: `https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=${encodeURIComponent(address)}&benchmark=Public_AR_Current&format=json`,
      }] : [{
        name: 'Fuente adicional · Dirección de la sede',
        url: addressCheck,
      }]),
      ...(facebook ? [{ name: 'Página de la congregación', url: facebook }] : []),
      ...recordings.map(({ label, url }) => ({ name: label, url })),
    ],
    schedules: [],
    destinations: [
      ...(viewingPage ? [{
        id: `${slug}-facebook`, provider: 'facebook', kind: 'channel', url: viewingPage, state: 'unknown',
      }] : []),
      ...recordings,
    ],
  })),
  ...registryLocalities.map(([
    slug, name, state, time_zone, [localityId, latitude, longitude], ein, report, propertySource,
  ]) => ({
    slug, name, locality: name, region: `${state}, EE. UU.`, country_code: 'US', time_zone,
    latitude, longitude, precision: 'locality', position_attribution: 'geonames',
    reviewed_on: '2026-11-30',
    sources: [
      { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${localityId}/` },
      { name: 'Registro del IRS · Nonprofit Explorer', url: `https://projects.propublica.org/nonprofits/organizations/${ein}` },
      { name: 'LLDM · Reportaje de la congregación', url: report },
      ...(propertySource ? [propertySource] : []),
    ],
    schedules: [],
    destinations: [],
  })),
  ...censusStreetVenues.map(([
    slug, name, locality, state, time_zone, address, [latitude, longitude], countyFips, sources, recordings = [],
  ]) => ({
    slug, name, locality, region: `${state}, EE. UU.`, country_code: 'US', time_zone, address,
    latitude, longitude, precision: 'street', position_attribution: null,
    reviewed_on: '2026-11-30',
    sources: [
      ...sources,
      {
        name: 'Censo de EE. UU. · Rangos de direcciones TIGER/Line 2025',
        url: `https://www2.census.gov/geo/tiger/TIGER2025/EDGES/tl_2025_${countyFips}_edges.zip`,
      },
      ...recordings.map(({ label, url }) => ({ name: label, url })),
    ],
    schedules: [],
    destinations: recordings,
  })),
  {
    slug: 'us-nm-roswell',
    name: 'Roswell',
    locality: 'Roswell',
    region: 'Nuevo México, EE. UU.',
    country_code: 'US',
    time_zone: 'America/Denver',
    address: '211 N Garden Ave, Roswell, NM 88201',
    latitude: 33.3950573,
    longitude: -104.513425,
    precision: 'street',
    position_attribution: 'osm',
    reviewed_on: '2026-11-30',
    sources: [
      { name: 'OpenStreetMap · Lugar de culto', url: 'https://www.openstreetmap.org/way/369200388' },
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+211+N+Garden+Ave+Roswell+NM' },
      { name: 'Ciudad de Roswell · Inmueble de la congregación', url: 'https://services6.arcgis.com/I7MpuerrA39ZTFsX/arcgis/rest/services/City_of_Roswell_Tyler_Reference_Data/FeatureServer/2/query?where=OBJECTID+%3D+18797&outFields=OBJECTID%2CName%2COWNER_NAME%2CPROP_ADD%2CAccountNo%2CAssessor_Property_Info&f=pjson&outSR=4326&returnGeometry=false' },
      { name: 'LLDM · Reportaje de la congregación', url: 'https://lldmnews.com/4588-2/' },
    ],
    schedules: [],
    destinations: [],
  },
  {
    slug: 'us-nv-reno',
    name: 'Reno',
    locality: 'Reno',
    region: 'Nevada, EE. UU.',
    country_code: 'US',
    time_zone: 'America/Los_Angeles',
    address: '516 Denslowe Dr, Reno, NV 89512',
    latitude: 39.5439882,
    longitude: -119.8073239,
    precision: 'street',
    position_attribution: 'osm',
    reviewed_on: '2026-11-30',
    sources: [
      { name: 'Google Maps · Ficha pública y letrero de la congregación', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Reno+Nevada' },
      { name: 'OpenStreetMap · Dirección en Denslowe Drive', url: 'https://www.openstreetmap.org/node/12289518870' },
    ],
    schedules: [],
    destinations: [],
  },
  {
    slug: 'us-nv-henderson',
    name: 'Henderson',
    locality: 'Henderson',
    region: 'Nevada, EE. UU.',
    country_code: 'US',
    time_zone: 'America/Los_Angeles',
    latitude: 36.0397,
    longitude: -114.98194,
    precision: 'locality',
    position_attribution: 'geonames',
    reviewed_on: '2026-11-30',
    sources: [
      { name: 'Página de la congregación', url: 'https://www.facebook.com/lldm.henderson.NV/' },
      { name: 'GeoNames · Punto de la localidad', url: 'https://www.geonames.org/5505411/' },
      { name: 'Congregación de Henderson · Grabación', url: 'https://www.facebook.com/reel/922248244148817/' },
    ],
    schedules: [],
    destinations: [
      {
        id: 'us-nv-henderson-may-2026-recording', label: 'Grabación · 7 may. 2026',
        provider: 'facebook', kind: 'watch', url: 'https://www.facebook.com/reel/922248244148817/',
        state: 'ended', reviewed_on: '2026-11-30',
      },
      {
        id: 'us-nv-henderson-facebook', provider: 'facebook', kind: 'channel',
        url: 'https://www.facebook.com/lldm.henderson.NV/', state: 'unknown',
      },
    ],
  },
]
