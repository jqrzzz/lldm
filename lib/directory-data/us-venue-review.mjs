// Published U.S. street addresses corroborated with public worship records.
const venues = [
  ["us-tx-dallas-oak-cliff", "Dallas · Oak Cliff", "Dallas", "Texas", "America/Chicago",
    "120 N Oak Cliff Blvd, Dallas, TX 75208", [32.7460691, -96.8524213], "way/465783621", "https://oakcliff.advocatemag.com/2023/01/lldm-church/", 'census'],
  ["us-tx-lubbock", "Lubbock", "Lubbock", "Texas", "America/Chicago",
    "406 N University Ave, Lubbock, TX 79415", [33.6041004, -101.8699425], "way/466280443", "https://www.chamberofcommerce.com/business-directory/texas/lubbock/church/2003143332-la-luz-del-mundo", 'census'],
  ["us-tx-garland-first", "Garland · First Street", "Garland", "Texas", "America/Chicago",
    "2929 S First St, Garland, TX 75041", [32.8817936, -96.6315725], "way/655039666", "https://www.chamberofcommerce.com/business-directory/texas/garland/religious-institution/2026603765-la-luz-del-mundo-the-light-of-the-world", 'census'],
  ["us-tx-houston-canal", "Houston · Canal", "Houston", "Texas", "America/Chicago",
    "4719 Canal St, Houston, TX 77011", [29.7479311, -95.3259068], "way/670968442", "https://www.chamberofcommerce.com/business-directory/texas/houston/christian-church/30880907-la-luz-del-mundo", 'census', "https://www.facebook.com/lldmcanalhouston/"],
  ["us-tx-port-arthur", "Port Arthur", "Port Arthur", "Texas", "America/Chicago",
    "3316 TX-73, Port Arthur, TX 77642", [29.9210008, -93.9497478], "way/772565186", "https://www.mapquest.com/us/texas/la-luz-del-mundo-port-arthur-texas-652586929", "https://www.chamberofcommerce.com/business-directory/texas/port-arthur/church/31007578-church-the-light-of-the-world"],
  ["us-co-grand-junction", "Grand Junction", "Grand Junction", "Colorado", "America/Denver",
    "506 28 1/2 Rd, Grand Junction, CO 81501", [39.0782957, -108.5241665], "way/489709519", "https://www.chamberofcommerce.com/business-directory/colorado/grand-junction/church/2015890785-iglesia-la-luz-del-mundo", 'census'],
  ["us-ny-brooklyn-sunset-park", "Brooklyn · Sunset Park", "Brooklyn", "Nueva York", "America/New_York",
    "5313 4th Ave, Brooklyn, NY 11220", [40.6442201, -74.0144153], "way/1022909991", "https://www.findglocal.com/US/Brooklyn/689876811128519/Iglesia-La-Luz-Del-Mundo-Brooklyn-NY", 'census'],
  ["us-ny-middletown", "Middletown", "Middletown", "Nueva York", "America/New_York",
    "275 North St, Middletown, NY 10940", [41.4530483, -74.4147055], "way/549844093", "https://www.findglocal.com/US/Middletown/1637384423156815/La-Luz-Del-Mundo-Middletown-NY", 'census'],
  ["us-nj-bridgeton", "Bridgeton", "Bridgeton", "Nueva Jersey", "America/New_York",
    "147 E Commerce St, Bridgeton, NJ 08302", [39.4288712, -75.2315288], "node/4376178093", "https://www.chamberofcommerce.com/business-directory/new-jersey/bridgeton/church/2027880153-iglesia-la-luz-del-mundo", 'census'],
  ["us-il-chicago-calle-26", "Chicago · Calle 26", "Chicago", "Illinois", "America/Chicago",
    "4201 W 26th St, Chicago, IL 60623", [41.8433657, -87.7294994], "node/354213485", "https://www.mapquest.com/us/illinois/la-luz-del-mundo-434236113", 'census'],
]

export const usVenueCongregations = [
  ...venues.map(([
    slug, name, locality, state, time_zone, address, [latitude, longitude], osmObject, venueUrl, addressCheck, facebook,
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
    ],
    schedules: [],
    destinations: facebook ? [{
      id: `${slug}-facebook`, provider: 'facebook', kind: 'channel', url: facebook, state: 'unknown',
    }] : [],
  })),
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
    ],
    schedules: [],
    destinations: [{
      id: 'us-nv-henderson-facebook',
      provider: 'facebook',
      kind: 'channel',
      url: 'https://www.facebook.com/lldm.henderson.NV/',
      state: 'unknown',
    }],
  },
]
