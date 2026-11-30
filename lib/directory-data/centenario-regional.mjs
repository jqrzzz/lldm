// GeoNames points represent the locality when a worship address needs corroboration.
const reports = [
  ['us-ak-anchorage', 'Anchorage', 'Alaska, EE. UU.', 'US', 61.21806, -149.90028, 'America/Anchorage', 5879400,
    'faro-de-fe-en-el-extremo-del-mundo', 'https://www.facebook.com/lldmalaska/',
    'https://www.alaskasnewssource.com/content/news/Wedding-cake-church-opens-doors-to-congregation-after-a-decade-of-building-511605912.html'],
  ['us-or-woodburn', 'Woodburn', 'Oregón, EE. UU.', 'US', 45.14373, -122.85537, 'America/Los_Angeles', 5761708,
    'casa-de-oracion-en-woodburn-oregon-un-ejemplo-de-unidad-y-fe'],
  ['us-or-salem', 'Salem', 'Oregón, EE. UU.', 'US', 44.9429, -123.0351, 'America/Los_Angeles', 5750162,
    'en-salem-oregon-brilla-la-luz-del-mundo'],
  ['us-or-aurora', 'Aurora', 'Oregón, EE. UU.', 'US', 45.23095, -122.75593, 'America/Los_Angeles', 5711906,
    'recinto-en-aurora-oregon-parte-de-la-historia-de-la-luz-del-mundo'],
  ['us-or-portland', 'Portland', 'Oregón, EE. UU.', 'US', 45.52345, -122.67621, 'America/Los_Angeles', 5746545,
    'templo-en-portland-punto-de-encuentro-de-la-luz-del-mundo'],
  ['us-or-canby', 'Canby', 'Oregón, EE. UU.', 'US', 45.2629, -122.69259, 'America/Los_Angeles', 5717758,
    'santuario-de-fe-templo-de-canby-en-el-estado-de-oregon'],
  ['us-hi-hilo', 'Hilo', 'Hawái, EE. UU.', 'US', 19.72991, -155.09073, 'Pacific/Honolulu', 5855927,
    'templo-de-hilo-hawaii-epicentro-del-centenario',
    'https://www.facebook.com/p/La-Luz-del-Mundo-en-Hilo-Hawaii-61565371127632/'],
  ['us-id-nampa', 'Nampa', 'Idaho, EE. UU.', 'US', 43.54072, -116.56346, 'America/Boise', 5601933,
    'estructuras-de-fe-un-fruto-de-amor-en-nampa'],
  ['us-wa-vancouver', 'Vancouver', 'Washington, EE. UU.', 'US', 45.63873, -122.66149, 'America/Los_Angeles', 5814616,
    'un-nuevo-templo-engalana-la-celebracion-del-centenario-en-vancouver'],
  ['mx-pue-san-lucas-atzala', 'San Lucas Atzala', 'Puebla, México', 'MX', 19.10378, -98.48201, 'America/Mexico_City', 9870940,
    'con-jubilo-la-luz-del-mundo-inaugura-nueva-casa-de-oracion-en-san-lucas-atzala-puebla'],
  ['mx-pue-san-andres-azumiatla', 'San Andrés Azumiatla', 'Puebla, México', 'MX', 18.90417, -98.25278, 'America/Mexico_City', 8858178,
    'abre-sus-puertas-nueva-casa-de-oracion-en-san-andres-de-azumiata-puebla'],
  ['mx-gto-san-miguel-de-allende', 'San Miguel de Allende', 'Guanajuato, México', 'MX', 20.91528, -100.74389, 'America/Mexico_City', 3985344,
    'casa-de-oracion-en-el-100-aniversario-de-la-luz-del-mundo-san-miguel-de-allende-tu-tiempo-ha-llegado'],
  ['sv-la-union', 'La Unión', 'La Unión, El Salvador', 'SV', 13.33915, -87.84328, 'America/El_Salvador', 3584772,
    'un-nuevo-templo-engalana-la-celebracion-del-centenario-en-el-salvador',
    'https://www.facebook.com/LldmLaUnionElSalvador/'],
  ['bo-cochabamba-capinota', 'Capinota', 'Cochabamba, Bolivia', 'BO', -17.71113, -66.26082, 'America/La_Paz', 3922125,
    'fiesta-espiritual-en-bolivia-se-inaugura-una-casa-de-oracion-en-capinota-para-la-gloria-de-dios'],
  ['us-wy-casper', 'Casper', 'Wyoming, EE. UU.', 'US', 42.86663, -106.31308, 'America/Denver', 5820705,
    'casa-de-dios-y-puerta-del-cielo-en-wyoming-ee-uu-se-inaugura-un-nuevo-templo'],
  ['us-va-harrisonburg', 'Harrisonburg', 'Virginia, EE. UU.', 'US', 38.44957, -78.86892, 'America/New_York', 4763231,
    'se-edifica-casa-de-oracion-a-la-gloria-de-dios-en-harrisonburg-va-ee-uu'],
  ['mx-sin-el-fuerte', 'El Fuerte', 'Sinaloa, México', 'MX', 26.41691, -108.61816, 'America/Mazatlan', 4009788,
    'en-sinaloa-brilla-la-luz-del-mundo-se-inaugura-templo-en-el-fuerte'],
  ['mx-nay-el-trapichillo', 'El Trapichillo', 'Nayarit, México', 'MX', 21.57416, -104.98271, 'America/Mazatlan', 4007143,
    'en-el-trapichillo-nayarit-la-luz-del-mundo-edifica-una-nueva-casa-de-oracion'],
  ['mx-ver-ixhuatlancillo', 'Ixhuatlancillo', 'Veracruz, México', 'MX', 18.89766, -97.14899, 'America/Mexico_City', 3526714,
    'patrimonio-de-fe-inauguracion-de-templo-en-ixhuatlancillo-veracruz'],
  ['mx-ver-coatzintla', 'Coatzintla', 'Veracruz, México', 'MX', 20.48699, -97.46823, 'America/Mexico_City', 3530513,
    'realizan-corte-de-liston-inaugural-en-coatzintla-veracruz'],
  ['mx-ver-cascajal-dos', 'Cascajal Dos', 'Veracruz, México', 'MX', 17.30361, -94.77, 'America/Mexico_City', 8878345,
    'inauguran-nueva-casa-de-oracion-en-el-cascajal-ii-veracruz-mexico',
    null, 'https://volviendoalabiblia.com.mx/iglesia/la-luz-del-mundo-145/'],
  ['mx-pue-san-simon-de-bravo', 'San Simón de Bravo', 'Puebla, México', 'MX', 18.96733, -97.71197, 'America/Mexico_City', 3517786,
    'inauguracion-de-nueva-casa-de-oracion-en-san-simon-de-bravo-puebla'],
  ['mx-pue-cholula-san-sebastian', 'San Sebastián Tepalcatepec', 'Puebla, México', 'MX', 19.09216, -98.33327, 'America/Mexico_City', 9872839,
    'en-puebla-se-abre-una-casa-de-oracion-para-alabar-a-dios',
    null, 'https://findandvisitchurch.com/churches/puebla/san-pedro-cholula/la-luz-del-mundo-san-pedro-cholula'],
  ['mx-jal-tonala', 'Tonalá · Jalisco', 'Jalisco, México', 'MX', 20.62263, -103.24168, 'America/Mexico_City', 3981369,
    'una-casa-de-oracion-edificada-en-jalisco-para-la-gloria-de-dios'],
  ['mx-mex-chimalhuacan-xaltipac', 'Xaltipac · Chimalhuacán', 'Estado de México, México', 'MX', 19.41099, -98.98362, 'America/Mexico_City', 11364096,
    'fe-y-victoria-en-xaltipac-inauguran-majestuosa-casa-de-oracion-en-el-centenario',
    null, 'https://volviendoalabiblia.com.mx/iglesia/iglesia-la-luz-del-mundo-xaltipac/'],
  ['mx-tam-gonzalez-la-reforma', 'La Reforma · González', 'Tamaulipas, México', 'MX', 22.48858, -98.31273, 'America/Monterrey', 3482915,
    'la-reforma-vive-un-dia-de-bendicion-inauguracion-de-un-nuevo-templo',
    null, 'https://volviendoalabiblia.com.mx/iglesia/la-luz-del-mundo-163/'],
]

const reviewedVenues = {
  'us-ak-anchorage': {
    latitude: 61.19791845, longitude: -149.88187456,
    map: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Anchorage+Alaska',
    censusAddress: '106 E Fireweed Ln, Anchorage, AK 99503',
    osm: 'way/827416508',
    showDirections: true,
    viewingRequiresSignIn: true,
    extraSources: [{ name: 'IRS · Registro de la organización', url: 'https://projects.propublica.org/nonprofits/organizations/201713862' }],
  },
  'us-hi-hilo': {
    latitude: 19.69082166, longitude: -155.06951417,
    map: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Hilo+Hawaii',
    censusAddress: '1967 Kinoole St, Hilo, HI 96720',
    showDirections: true,
    viewingRequiresSignIn: true,
    extraSources: [{
      name: 'Dirección de la congregación', url: 'https://www.facebook.com/profile.php?id=61565371127632&sk=about_contact_and_basic_info',
    }],
    recording: {
      id: 'us-hi-hilo-anniversary-recording', label: 'Grabación · Aniversario en Hilo',
      url: 'https://www.facebook.com/reel/1381535673553899/', kind: 'watch',
      provider: 'facebook', state: 'ended', reviewed_on: '2026-11-30',
    },
  },
  'us-id-nampa': {
    latitude: 43.57643878, longitude: -116.56098481,
    map: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Nampa+Idaho',
    censusAddress: '323 13th Ave S, Nampa, ID 83651',
    showDirections: true,
    extraSources: [{ name: 'Dirección de la congregación', url: 'https://www.facebook.com/LldmNampaIdaho/about_contact_and_basic_info/' }],
    recording: {
      id: 'us-id-nampa-anniversary-recording', label: 'Grabación · Aniversario en Nampa',
      url: 'https://www.facebook.com/reel/966175489717094/', kind: 'watch',
      provider: 'facebook', state: 'ended', reviewed_on: '2026-11-30',
    },
  },
  'us-or-aurora': {
    latitude: 45.23208068, longitude: -122.78491269,
    map: 'https://www.google.com/maps/search/?api=1&query=The+Light+Of+The+World+Church+LLDM+Aurora+Marion+County+Oregon',
    censusAddress: '13533 Ehlen Rd NE, Aurora, OR 97002',
    showDirections: true,
  },
  'us-or-canby': {
    latitude: 45.26502365, longitude: -122.69275817,
    map: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Canby+Oregon',
    censusAddress: '311 N Juniper St, Canby, OR 97013',
    osm: 'way/328874580',
    showDirections: true,
    extraSources: [{ name: 'OpenStreetMap · Lugar de culto', url: 'https://www.openstreetmap.org/node/357363128' }],
  },
  'us-or-portland': {
    latitude: 45.55741988, longitude: -122.55420245,
    map: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Portland+Oregon',
    censusAddress: '4700 NE 105th Ave, Portland, OR 97220',
    osm: 'way/1422326277',
    showDirections: true,
  },
  'us-or-salem': {
    latitude: 44.95987230, longitude: -123.02654270,
    map: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Salem+Oregon',
    censusAddress: '580 Highland Ave NE, Salem, OR 97301',
    osm: 'node/11342727142',
    showDirections: true,
  },
  'us-or-woodburn': {
    latitude: 45.14351670, longitude: -122.85304490,
    map: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Woodburn+Oregon',
    censusAddress: '195 E Lincoln St, Woodburn, OR 97071',
    osm: 'node/11493945099',
    showDirections: true,
  },
  'us-wa-vancouver': {
    latitude: 45.64490400, longitude: -122.65783400,
    map: 'https://www.google.com/maps/search/?api=1&query=templo+La+Luz+del+Mundo+Iglesia+Vancouver+Clark+County+Washington',
    censusAddress: '3214 N St, Vancouver, WA 98663',
    osm: 'way/833145310',
    showDirections: true,
    extraSources: [{ name: 'Holy Apostles · Dirección actual', url: 'https://holy12.org/' }],
  },
}

export const centenarioRegionalCongregations = reports.map(([
  slug, name, region, country_code, latitude, longitude, time_zone, geoId, article, facebook, localCoverage,
]) => {
  const venue = reviewedVenues[slug]
  const sources = [{ name: 'Centenario · Reportaje de la congregación', url: `https://www.lldmcentenario.org/${article}/` }]
  if (venue) {
    sources.push({ name: 'Google Maps · Ficha pública del templo', url: venue.map }, {
      name: 'Geocodificador del Censo de EE. UU.',
      url: `https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=${encodeURIComponent(venue.censusAddress)}&benchmark=Public_AR_Current&format=json`,
    })
    if (venue.osm) sources.push({ name: 'OpenStreetMap · Referencia del mapa', url: `https://www.openstreetmap.org/${venue.osm}` })
    sources.push(...(venue.extraSources ?? []))
    if (venue.recording) sources.push({ name: 'Grabación de la congregación', url: venue.recording.url })
  } else {
    sources.push({ name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${geoId}/` })
  }
  if (facebook) sources.push({ name: 'Página de la congregación', url: facebook })
  if (localCoverage) sources.push({ name: 'Fuente local complementaria', url: localCoverage })
  return {
    slug, name, locality: name.split(' · ')[0], region, country_code, time_zone,
    latitude: venue?.latitude ?? latitude,
    longitude: venue?.longitude ?? longitude,
    precision: venue ? 'street' : 'locality',
    position_attribution: venue ? (venue.osm ? 'osm' : 'census') : 'geonames',
    ...(venue?.showDirections ? { address: venue.censusAddress } : {}),
    reviewed_on: '2026-11-30',
    sources,
    schedules: [],
    destinations: [
      ...(venue?.recording ? [venue.recording] : []),
      ...(facebook && !venue?.viewingRequiresSignIn ? [{
        id: `${slug}-facebook`, provider: 'facebook', kind: 'channel', url: facebook, state: 'unknown',
      }] : []),
    ],
  }
})
