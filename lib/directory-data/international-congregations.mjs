const reviewed_on = '2026-11-29'
const congregation = url => ({ name: 'Página de la congregación', url })
const localListing = url => ({ name: 'Ficha pública de la congregación', url })

const localities = [
  {
    slug: 'au-nsw-sydney', name: 'Sídney', locality: 'Sídney',
    country_code: 'AU', region: 'Nueva Gales del Sur, Australia', time_zone: 'Australia/Sydney',
    point: [2147714, -33.86785, 151.20732],
    evidence: [
      { name: 'Centenario · Congregación de Sídney', url: 'https://www.lldmcentenario.org/sydney-eleva-sus-voces-en-gratitud-a-dios/' },
      localListing('https://www.findglocal.com/XX/Unknown/996357857147869/La-Luz-Del-Mundo-Sydney-Australia'),
    ],
  },
  {
    slug: 'ca-ab-edmonton', name: 'Edmonton', locality: 'Edmonton',
    country_code: 'CA', region: 'Alberta, Canadá', time_zone: 'America/Edmonton',
    point: [5946768, 53.55014, -113.46871], reviewed_on: '2026-11-30',
    evidence: [
      congregation('https://www.facebook.com/lldmedmontoncanada/about/'),
      { name: 'LLDM News · Comunidad de Edmonton', url: 'https://lldmnews.com/3108-2/' },
    ],
  },
  {
    slug: 'ch-geneva-vernier', name: 'Ginebra · Vernier', locality: 'Vernier',
    country_code: 'CH', region: 'Ginebra, Suiza', time_zone: 'Europe/Zurich',
    point: [2658154, 46.21702, 6.08497],
    facebook: 'https://www.facebook.com/p/La-Lumi%C3%A8re-du-Monde-Gen%C3%A8ve-Suisse-100064528607147/',
  },
  {
    slug: 'ch-vaud-lausanne', name: 'Lausana', locality: 'Lausana',
    country_code: 'CH', region: 'Vaud, Suiza', time_zone: 'Europe/Zurich',
    point: [2659994, 46.516, 6.63282],
    facebook: 'https://www.facebook.com/people/La-Lumiere-Du-Monde-Lausanne/61561113479504/',
  },
  {
    slug: 'gq-bata', name: 'Bata', locality: 'Bata',
    country_code: 'GQ', region: 'Litoral, Guinea Ecuatorial', time_zone: 'Africa/Malabo',
    point: [2310046, 1.86391, 9.76582], reviewed_on: '2026-11-30',
    evidence: [
      { name: 'LLDM News · Congregación de Bata', url: 'https://lldmnews.com/crece-la-luz-del-mundo-en-bata-sorprendente-aumento-de-fieles-en-africa/' },
      localListing('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Bata+Guinea+Ecuatorial'),
    ],
  },
  {
    slug: 'gq-malabo', name: 'Malabo · Ela Nguema', locality: 'Ela Nguema',
    country_code: 'GQ', region: 'Bioko Norte, Guinea Ecuatorial', time_zone: 'Africa/Malabo',
    point: [2309529, 3.75, 8.78333], reviewed_on: '2026-11-30',
    evidence: [
      localListing('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Malabo+Guinea+Ecuatorial'),
      congregation('https://www.facebook.com/people/La-Luz-Del-Mundo-Malabo-Guinea-Ecuatorial-Africa/100064780990674/'),
      { name: 'Centenario · Malabo', url: 'https://www.lldmcentenario.org/en-malabo-florece-la-alegria-del-centenario/' },
    ],
  },
  {
    slug: 'gq-malabo-timbabe', name: 'Malabo · Timbabé', locality: 'Malabo',
    country_code: 'GQ', region: 'Bioko Norte, Guinea Ecuatorial', time_zone: 'Africa/Malabo',
    point: [2309527, 3.75578, 8.78166], reviewed_on: '2026-11-30',
    evidence: [
      { name: 'Centenario · Templo de Timbabé', url: 'https://www.lldmcentenario.org/profundas-ensenanzas-doctrinales-a-los-fieles-en-guinea-ecuatorial/' },
      { name: 'Real Equatorial Guinea · Distrito urbano 5 de Malabo', url: 'https://realequatorialguinea.com/destacado/politica/inaugurada-la-carretera-sampaka-timbabe-en-malabo/' },
    ],
  },
  {
    slug: 'il-nazareth', name: 'Nazaret', locality: 'Nazaret',
    country_code: 'IL', region: 'Distrito Norte, Israel', time_zone: 'Asia/Jerusalem',
    point: [294098, 32.70087, 35.29719], reviewed_on: '2026-11-30',
    evidence: [
      localListing('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Columna+y+Apoyo+Nazareth+Israel'),
      { name: 'LLDM News · Publicación de Nazaret', url: 'https://lldmnews.com/1661-2/' },
    ],
  },
  {
    slug: 'il-tel-aviv', name: 'Tel Aviv', locality: 'Tel Aviv',
    country_code: 'IL', region: 'Distrito de Tel Aviv, Israel', time_zone: 'Asia/Jerusalem',
    point: [293397, 32.08088, 34.78057], reviewed_on: '2026-11-30',
    evidence: [
      localListing('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Columna+y+Apoyo+Tel+Aviv+Israel'),
      { name: 'LLDM News · Publicación de Tel Aviv', url: 'https://lldmnews.com/932-2/' },
    ],
  },
  {
    slug: 'pt-lisbon-odivelas', name: 'Lisboa · Odivelas', locality: 'Odivelas',
    country_code: 'PT', region: 'Distrito de Lisboa, Portugal', time_zone: 'Europe/Lisbon',
    point: [2265467, 38.79269, -9.1838],
    evidence: [congregation('https://www.instagram.com/lldm_lisboa/')],
    facebook: 'https://www.facebook.com/LLDMLISBOAPORTUGAL/videos/',
  },
  {
    slug: 'pt-porto', name: 'Oporto', locality: 'Oporto',
    country_code: 'PT', region: 'Distrito de Oporto, Portugal', time_zone: 'Europe/Lisbon',
    point: [2735943, 41.1485, -8.61097],
    evidence: [congregation('https://www.instagram.com/lldm.oporto/')],
  },
]

const torontoPage = 'https://www.facebook.com/people/LLDM-Toronto-Canada/100064713367486/'
const melbourneListing = 'https://www.findglocal.com/AU/Melbourne/288329014676869/The-Light-of-the-World-Church%2C-Melbourne'
const torontoLicence = {
  name: 'Open Government Licence – Toronto',
  url: 'https://open.toronto.ca/open-data-licence/',
}

export const internationalCongregations = [
  ...localities.map(({ point: [id, latitude, longitude], evidence = [], facebook, reviewed_on: reviewedOn = reviewed_on, ...venue }) => ({
    ...venue, latitude, longitude, precision: 'locality', position_attribution: 'geonames', reviewed_on: reviewedOn,
    sources: [
      ...evidence,
      ...(facebook ? [congregation(facebook)] : []),
      { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` },
    ],
    schedules: [],
    destinations: facebook ? [{
      id: `${venue.slug}-facebook`, provider: 'facebook', kind: 'channel', url: facebook, state: 'unknown',
    }] : [],
  })),
  {
    slug: 'ca-bc-surrey', name: 'Vancouver · Surrey', locality: 'Surrey',
    country_code: 'CA', region: 'Columbia Británica, Canadá', time_zone: 'America/Vancouver',
    address: '10705 King George Blvd, Surrey, BC, Canada',
    latitude: 49.1971731, longitude: -122.8455656,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      congregation('https://www.facebook.com/LDMVancouverBC/'),
      localListing('https://www.mapquest.com/ca/british-columbia/iglesia-la-luz-del-mundo-church-the-light-835560905'),
      localListing('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Surrey+British+Columbia+Canada'),
      { name: 'Columbia Británica · Geocodificador cívico', url: 'https://geocoder.api.gov.bc.ca/addresses.geojson?addressString=10705+King+George+Boulevard%2C+Surrey%2C+BC&maxResults=2' },
      { name: 'OpenStreetMap · Punto de dirección', url: 'https://www.openstreetmap.org/node/1101541881' },
    ],
    schedules: [], destinations: [],
  },
  {
    slug: 'ca-qc-quebec-city', name: 'Ciudad de Quebec', locality: 'Ciudad de Quebec',
    country_code: 'CA', region: 'Quebec, Canadá', time_zone: 'America/Toronto',
    latitude: 46.8072421, longitude: -71.2267727,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      congregation('https://www.facebook.com/LLDMQuebec/about/'),
      localListing('https://www.google.com/maps/search/?api=1&query=%C3%89glise+la+Lumi%C3%A8re+du+Monde+La+Luz+del+Mundo+Qu%C3%A9bec+ville+Canada'),
      { name: 'OpenStreetMap · Punto de dirección', url: 'https://www.openstreetmap.org/node/1198687786' },
    ],
    schedules: [], destinations: [],
  },
  {
    slug: 'au-vic-melbourne-tullamarine', name: 'Melbourne · Tullamarine', locality: 'Tullamarine',
    country_code: 'AU', region: 'Victoria, Australia', time_zone: 'Australia/Melbourne',
    address: 'Unit 8, 9 Lindaway Place, Tullamarine VIC 3043',
    latitude: -37.7029407, longitude: 144.8859149,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      congregation('https://www.facebook.com/tlotwmelb/'),
      localListing(melbourneListing),
      { name: 'Google Maps · Sede de Melbourne', url: 'https://www.google.com/maps/search/?api=1&query=The+Light+of+the+World+Church+8%2F9+Lindaway+Place+Tullamarine' },
      { name: 'Vicmap Address · Registro 4845125', url: 'https://discover.data.vic.gov.au/dataset/vicmap-address' },
      { name: 'OpenStreetMap · Dirección de la unidad 8', url: 'https://www.openstreetmap.org/node/12419396177' },
    ],
    schedules: [{ id: 'melbourne-sunday-school', weekday: 7, time: '10:00', name: 'Escuela dominical' }],
    destinations: [],
  },
  {
    slug: 'au-albury-wodonga', name: 'Albury-Wodonga · Misión', locality: 'Albury-Wodonga',
    country_code: 'AU', region: 'Nueva Gales del Sur y Victoria, Australia', time_zone: 'Australia/Melbourne',
    latitude: -36.13094396821067, longitude: 146.90467976060975,
    precision: 'locality', position_attribution: 'abs', reviewed_on: '2026-11-30',
    sources: [
      { name: 'Congregación de Melbourne · Apertura de la misión', url: melbourneListing },
      { name: 'Australian Bureau of Statistics · Área urbana 1001', url: 'https://www.abs.gov.au/census/find-census-data/quickstats/2021/1001' },
      { name: 'Australian Bureau of Statistics · Punto del área urbana', url: 'https://geo.abs.gov.au/arcgis/rest/services/ASGS2021/SUA/MapServer/2' },
    ],
    schedules: [],
    destinations: [],
  },
  {
    slug: 'ca-qc-montreal', name: 'Montréal · Pointe-aux-Trembles', locality: 'Pointe-aux-Trembles',
    country_code: 'CA', region: 'Quebec, Canadá', time_zone: 'America/Toronto',
    address: '547 32e Avenue, Pointe-aux-Trembles, Montréal, QC H1A 3L3',
    latitude: 45.656137, longitude: -73.4927362,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      congregation('https://www.facebook.com/iglesiala.luzdelmundomontreal/about/'),
      { name: 'Registraire des entreprises du Québec · NEQ 1149822141', url: 'https://www.donneesquebec.ca/recherche/dataset/registre-des-entreprises' },
      { name: 'Ville de Montréal · Registro de inmuebles 02100288', url: 'https://donnees.montreal.ca/api/3/action/datastore_search?resource_id=2b9dfc3d-91d3-48de-b32c-a2a6d9417079&q=547+32e&limit=5' },
      { name: 'OpenStreetMap · Dirección en 32e Avenue', url: 'https://www.openstreetmap.org/node/11973210283' },
    ],
    schedules: [],
    destinations: [],
  },
  {
    slug: 'be-brussels', name: 'Bruselas', locality: 'Bruselas',
    country_code: 'BE', region: 'Bruselas-Capital, Bélgica', time_zone: 'Europe/Brussels',
    address: '29 Boulevard d’Anvers, 1000 Bruxelles',
    latitude: 50.8569643, longitude: 4.3513154,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      congregation('https://www.facebook.com/lldmbruselasbelgica/about/'),
      localListing('https://www.findglocal.com/BE/Brussels/1964520343782745/Iglesia-La-Luz-del-Mundo---B%C3%A9lgica.'),
      { name: 'Mappy · Iglesia en Bruselas', url: 'https://fr.mappy.com/poi/69a413710fc4bb5efb134137' },
      { name: 'Banque-Carrefour des Entreprises · 0664.616.779', url: 'https://kbopub.economie.fgov.be/kbopub/toonondernemingps.html?ondernemingsnummer=664616779&lang=fr' },
      { name: 'OpenStreetMap · Boulevard d’Anvers 29', url: 'https://www.openstreetmap.org/way/242855642' },
    ],
    schedules: [],
    destinations: [],
  },
  {
    slug: 'ca-on-toronto-north-york', name: 'Toronto · North York', locality: 'North York',
    country_code: 'CA', region: 'Ontario, Canadá', time_zone: 'America/Toronto',
    address: '800 Arrow Rd, Unit 16, North York, ON M9M 2Z8',
    latitude: 43.7487729, longitude: -79.53265285,
    precision: 'street', position_attribution: 'toronto', reviewed_on: '2026-11-30',
    sources: [
      congregation(torontoPage),
      localListing('https://www.findglocal.com/CA/Toronto/493103727562989/LLDM-Toronto%2C-Canada'),
      localListing('https://www.mapquest.com/ca/ontario/lldm-toronto-canada-454921664'),
      { name: 'Canada Revenue Agency · Registro de organizaciones benéficas', url: 'https://apps.cra-arc.gc.ca/ebci/hacc/srch/pub/bscSrch?q.srchNmFltr=La%20Luz%20del%20Mundo' },
      { name: 'City of Toronto · Address Points (Municipal) · 9038142', url: 'https://open.toronto.ca/dataset/address-points-municipal-toronto-one-address-repository/' },
      torontoLicence,
    ],
    schedules: [],
    destinations: [{
      id: 'ca-on-toronto-north-york-facebook', provider: 'facebook', kind: 'channel', url: torontoPage, state: 'unknown',
    }],
  },
  {
    slug: 'gb-london-lewisham', name: 'Londres · Lewisham', locality: 'Lewisham',
    country_code: 'GB', region: 'Inglaterra, Reino Unido', time_zone: 'Europe/London',
    address: 'Limes Hall, Limes Grove, London SE13 6DD',
    latitude: 51.4597265, longitude: -0.0109496,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      congregation('https://www.facebook.com/LDM.south.London/about/'),
      { name: 'OpenStreetMap · Limes Hall', url: 'https://www.openstreetmap.org/way/339346905' },
      { name: 'Charity Commission · Informe anual de 2025', url: 'https://register-of-charities.charitycommission.gov.uk/en/charity-search/-/charity-details/5020629/accounts-and-annual-returns' },
    ],
    schedules: [],
    destinations: [],
  },
]
