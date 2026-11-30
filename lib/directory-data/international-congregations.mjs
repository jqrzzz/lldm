const reviewed_on = '2026-11-29'
const congregation = url => ({ name: 'Página de la congregación', url })
const localListing = url => ({ name: 'Ficha pública de la congregación', url })
const recordingSource = ({ label, url }) => ({ name: label, url })
const facebookRecording = (id, reelId, label) => ({
  id, label, url: `https://www.facebook.com/reel/${reelId}/`,
  provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: '2026-11-30',
})

const melbourneAnniversary = facebookRecording('au-melbourne-anniversary-recording', '548691784673149', 'Grabación · Aniversario de Melbourne')
const milanCentenary = facebookRecording('it-milan-centenary-recording', '1767744660600423', 'Grabación · Centenario en Milán')
const turinDecemberRecording = facebookRecording('it-turin-december-2024-recording', '3009108205908267', 'Grabación · 26 dic. 2024')
const turinPoHymn = facebookRecording('it-turin-po-hymn-recording', '543082951526982', 'Grabación · Canto junto al río Po')
const melbourneTenthAnniversary = facebookRecording('au-melbourne-tenth-anniversary-recording', '875043684525051', 'Grabación · 10.º aniversario apostólico')
const melbourneSeventhAnniversary = facebookRecording('au-melbourne-seventh-anniversary-recording', '1244550916036696', 'Grabación · 7.º aniversario apostólico')
const melbourneGreeting = facebookRecording('au-melbourne-greeting-recording', '1861442437398779', 'Grabación · Saludo de Melbourne')
const lewishamHistory = facebookRecording('gb-lewisham-history-recording', '975637974997892', 'Grabación · Historia de la congregación')
const oldKentCentennial = facebookRecording('gb-old-kent-road-centennial-recording', '2330146904409238', 'Grabación · Centenario en Londres')
const oldKentAprilRecording = {
  id: 'gb-old-kent-road-april-2026-recording', label: 'Grabación · 6 abr. 2026',
  url: 'https://www.facebook.com/TlotwUK/videos/931771472823743/',
  provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: '2026-11-30',
}
const oldKentCentennialTestimony = {
  id: 'gb-old-kent-road-centennial-testimony-recording', label: 'Grabación · Testimonio del Centenario',
  url: 'https://www.facebook.com/watch/?v=1804450660985674',
  provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: '2026-11-30',
}
const surreyMayService = facebookRecording('ca-surrey-may-service-recording', '26662696970080925', 'Grabación · 7 may. 2026')
const quebecAnniversary = facebookRecording('ca-quebec-anniversary-recording', '2063851941196023', 'Grabación · Aniversario en Quebec')
const edmontonAlbertaHymn = facebookRecording('ca-edmonton-alberta-hymn-recording', '255689408543259', 'Grabación · Alabanza de Edmonton y Calgary')
const torontoAnniversary = facebookRecording('ca-toronto-anniversary-recording', '993040690092436', 'Grabación · 7 may. 2026')
const torontoChoir = facebookRecording('ca-toronto-choir-recording', '1086751643638350', 'Grabación · Coro de Toronto')
const brusselsOutreach = facebookRecording('be-brussels-outreach-recording', '1895684321599759', 'Grabación · Jornada en Bruselas')
const brusselsChoir = facebookRecording('be-brussels-july-2026-choir-recording', '2531653740580644', 'Grabación · Coro del 26 jul. 2026')
const brusselsMayGreeting = facebookRecording('be-brussels-may-2026-greeting-recording', '2237486293674182', 'Grabación · Saludo del 7 may. 2026')
const lisbonPraiseService = facebookRecording('pt-lisbon-praise-service-recording', '1518764896546621', 'Grabación · Alabanzas del 3 may. 2026')
const lisbonGreeting = facebookRecording('pt-lisbon-greeting-recording', '1651731586317522', 'Grabación · Saludo de Lisboa')
const lisbonCentenary = facebookRecording('pt-lisbon-centenary-recording', '889491077456188', 'Grabación · Centenario del 6 abr. 2026')
const lisbonChoir = facebookRecording('pt-lisbon-gloria-recording', '1585827169680737', 'Grabación · Glória nas alturas')
const elvasGreeting = facebookRecording('pt-elvas-greeting-recording', '1235403588450479', 'Grabación · Saludo de Elvas')
const southLondonAnnualReport = {
  name: 'Charity Commission · Informe anual de 2025',
  url: 'https://register-of-charities.charitycommission.gov.uk/en/charity-search/-/charity-details/5020629/accounts-and-annual-returns',
}

const localities = [
  {
    slug: 'au-nsw-sydney', name: 'Sídney', locality: 'Sídney',
    country_code: 'AU', region: 'Nueva Gales del Sur, Australia', time_zone: 'Australia/Sydney',
    point: [2147714, -33.86785, 151.20732], reviewed_on: '2026-11-30',
    evidence: [
      { name: 'Centenario · Congregación de Sídney', url: 'https://www.lldmcentenario.org/sydney-eleva-sus-voces-en-gratitud-a-dios/' },
      localListing('https://www.findglocal.com/XX/Unknown/996357857147869/La-Luz-Del-Mundo-Sydney-Australia'),
    ],
    recordings: [
      facebookRecording('au-sydney-greeting-recording', '25054007307603401', 'Grabación · Saludo de Sídney'),
      facebookRecording('au-sydney-april-2025-recording', '2126809777744689', 'Grabación · 6 abr. 2025'),
      facebookRecording('au-sydney-hymn-recording', '398195056107182', 'Grabación · Canto de Sídney'),
      facebookRecording('au-sydney-centenary-square-recording', '862754814801962', 'Grabación · Coro en Centenary Square'),
      {
        id: 'au-sydney-birthday-greeting-recording', label: 'Grabación · Saludo de aniversario',
        url: 'https://www.facebook.com/lldmsydneyaus/videos/225427932689249/',
        provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: '2026-11-30',
      },
    ],
  },
  {
    slug: 'nz-auckland', name: 'Auckland', locality: 'Auckland',
    country_code: 'NZ', region: 'Auckland, Nueva Zelanda', time_zone: 'Pacific/Auckland',
    point: [2193733, -36.84853, 174.76349], reviewed_on: '2026-11-30',
    evidence: [
      { name: 'Charities Services · Registro CC63554', url: 'https://register.charities.govt.nz/CharitiesRegister/ViewCharity?accountId=f61d11cd-4c67-f011-bb45-0022480ffcd1' },
      { name: 'LLDM News · Congregación de Auckland', url: 'https://lldmnews.com/1658-2/' },
      congregation('https://www.facebook.com/tlotwnz/about/'),
    ],
    recordings: [
      facebookRecording('nz-auckland-centennial-recording', '1271028254983109', 'Grabación · Centenario'),
      facebookRecording('nz-auckland-anniversary-recording', '1203420757890642', 'Grabación · Aniversario en Auckland'),
      facebookRecording('nz-auckland-11th-anniversary-recording', '1481968856221181', 'Grabación · 11.º aniversario apostólico'),
      facebookRecording('nz-auckland-seventh-anniversary-recording', '2998657547056973', 'Grabación · 7.º aniversario apostólico'),
      {
        id: 'nz-auckland-fourth-anniversary-recording', label: 'Grabación · 4.º aniversario apostólico',
        url: 'https://www.facebook.com/tlotwnz/videos/527781434375809/',
        provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: '2026-11-30',
      },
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
    recordings: [edmontonAlbertaHymn],
  },
  {
    slug: 'ch-geneva-vernier', name: 'Ginebra · Vernier', locality: 'Vernier',
    country_code: 'CH', region: 'Ginebra, Suiza', time_zone: 'Europe/Zurich',
    point: [2658154, 46.21702, 6.08497], reviewed_on: '2026-11-30',
    facebook: 'https://www.facebook.com/p/La-Lumi%C3%A8re-du-Monde-Gen%C3%A8ve-Suisse-100064528607147/',
    recordings: [
      facebookRecording('ch-vernier-may-2024-recording', '407944055390773', 'Grabación · 7 may. 2024'),
      facebookRecording('ch-vernier-anniversary-recording', '1198185285185163', 'Grabación · Saludo de aniversario'),
    ],
  },
  {
    slug: 'ch-vaud-lausanne', name: 'Lausana', locality: 'Lausana',
    country_code: 'CH', region: 'Vaud, Suiza', time_zone: 'Europe/Zurich',
    point: [2659994, 46.516, 6.63282], reviewed_on: '2026-11-30',
    facebook: 'https://www.facebook.com/people/La-Lumiere-Du-Monde-Lausanne/61561113479504/',
    recordings: [facebookRecording('ch-lausanne-anniversary-recording', '1721704481791980', 'Grabación · Aniversario en Lausana')],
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
  ...localities.map(({ point: [id, latitude, longitude], evidence = [], facebook, recordings = [], reviewed_on: reviewedOn = reviewed_on, ...venue }) => ({
    ...venue, latitude, longitude, precision: 'locality', position_attribution: 'geonames', reviewed_on: reviewedOn,
    sources: [
      ...evidence,
      ...recordings.map(recordingSource),
      ...(facebook ? [congregation(facebook)] : []),
      { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` },
    ],
    schedules: [],
    destinations: [
      ...recordings,
      ...(facebook ? [{
        id: `${venue.slug}-facebook`, provider: 'facebook', kind: 'channel', url: facebook, state: 'unknown',
      }] : []),
    ],
  })),
  {
    slug: 'il-nazareth', name: 'Nazaret', locality: 'Nazaret',
    country_code: 'IL', region: 'Distrito Norte, Israel', time_zone: 'Asia/Jerusalem',
    address: 'P852+CR, Nazareth, Israel',
    latitude: 32.7086544, longitude: 35.301733, precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      localListing('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Columna+y+Apoyo+Nazareth+Israel'),
      { name: 'OpenStreetMap · Vía cercana al código de ubicación', url: 'https://www.openstreetmap.org/way/1084413917' },
      { name: 'LLDM News · Publicación de Nazaret', url: 'https://lldmnews.com/1661-2/' },
    ],
    schedules: [], destinations: [],
  },
  {
    slug: 'il-tel-aviv', name: 'Tel Aviv', locality: 'Tel Aviv',
    country_code: 'IL', region: 'Distrito de Tel Aviv, Israel', time_zone: 'Asia/Jerusalem',
    address: '87 Levinski St, Tel Aviv-Yafo, Israel',
    latitude: 32.058368, longitude: 34.776401, precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      localListing('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Columna+y+Apoyo+Tel+Aviv+Levinski+Israel'),
      { name: 'OpenStreetMap · Dirección en Levinski Street', url: 'https://www.openstreetmap.org/node/2079222167' },
      { name: 'LLDM News · Publicación de Tel Aviv', url: 'https://lldmnews.com/932-2/' },
    ],
    schedules: [], destinations: [],
  },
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
      recordingSource(surreyMayService),
    ],
    schedules: [], destinations: [surreyMayService],
  },
  {
    slug: 'ca-qc-quebec-city', name: 'Ciudad de Quebec', locality: 'Ciudad de Quebec',
    country_code: 'CA', region: 'Quebec, Canadá', time_zone: 'America/Toronto',
    address: '98 Rue Saint-Jean, Québec, QC G1R 1N5',
    latitude: 46.8072421, longitude: -71.2267727,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      congregation('https://www.facebook.com/LLDMQuebec/about/'),
      localListing('https://www.google.com/maps/search/?api=1&query=%C3%89glise+la+Lumi%C3%A8re+du+Monde+La+Luz+del+Mundo+Qu%C3%A9bec+ville+Canada'),
      { name: 'OpenStreetMap · Punto de dirección', url: 'https://www.openstreetmap.org/node/1198687786' },
      recordingSource(quebecAnniversary),
    ],
    schedules: [], destinations: [quebecAnniversary],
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
      recordingSource(melbourneAnniversary),
      recordingSource(melbourneTenthAnniversary),
      recordingSource(melbourneSeventhAnniversary),
      recordingSource(melbourneGreeting),
    ],
    schedules: [{ id: 'melbourne-sunday-school', weekday: 7, time: '10:00', name: 'Escuela dominical' }],
    destinations: [melbourneAnniversary, melbourneTenthAnniversary, melbourneSeventhAnniversary, melbourneGreeting],
  },
  {
    slug: 'au-qld-brisbane-carina', name: 'Brisbane · Carina', locality: 'Carina',
    country_code: 'AU', region: 'Queensland, Australia', time_zone: 'Australia/Brisbane',
    address: '270 Stanley Road, Carina QLD 4152',
    latitude: -27.4886476, longitude: 153.0933959,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      congregation('https://www.facebook.com/profile.php?id=61583979279007&sk=about_contact_and_basic_info'),
      localListing('https://www.google.com/maps/search/?api=1&query=La+Luz+Del+Mundo+Brisbane+270+Stanley+Road+Carina+Queensland&query_place_id=ChIJDzGuFABbkWsReMKVlnJfy3Q'),
      { name: 'OpenStreetMap · Dirección en Stanley Road', url: 'https://www.openstreetmap.org/node/6292375830' },
    ],
    schedules: [],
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
    slug: 'pt-lisbon-odivelas', name: 'Lisboa · Odivelas', locality: 'Odivelas',
    country_code: 'PT', region: 'Distrito de Lisboa, Portugal', time_zone: 'Europe/Lisbon',
    address: 'Rua António Maria Bravo 14, 2675-549 Odivelas, Portugal',
    latitude: 38.7903936, longitude: -9.18234607,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      { name: 'Congregación de Lisboa · Horario habitual', url: 'https://www.instagram.com/lldm_lisboa/' },
      congregation('https://www.facebook.com/LLDMLISBOAPORTUGAL/'),
      localListing('https://www.google.com/maps/search/?api=1&query=Igreja+La+Luz+Del+Mundo+Lisboa+Portugal+Odivelas&query_place_id=ChIJAWCay1EzGQ0R86U4dM_G9kY'),
      { name: 'OpenStreetMap · Rua António Maria Bravo', url: 'https://www.openstreetmap.org/way/47235632' },
      recordingSource(lisbonPraiseService),
      recordingSource(lisbonGreeting),
      recordingSource(lisbonCentenary),
      recordingSource(lisbonChoir),
    ],
    schedules: [
      { id: 'lisbon-sunday-service', weekday: 7, time: '10:00', name: 'Culto' },
      ...[1, 2, 3, 4, 5, 6].map(weekday => ({ id: `lisbon-evening-${weekday}`, weekday, time: '19:00', name: 'Culto' })),
    ],
    destinations: [lisbonPraiseService, lisbonGreeting, lisbonCentenary, lisbonChoir],
  },
  {
    slug: 'pt-elvas', name: 'Elvas', locality: 'Elvas',
    country_code: 'PT', region: 'Distrito de Portalegre, Portugal', time_zone: 'Europe/Lisbon',
    address: 'Rua do Emigrante 11, 7350-165 Elvas, Portugal',
    latitude: 38.87228541, longitude: -7.16297979,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      congregation('https://www.facebook.com/profile.php?id=61564984922102'),
      localListing('https://www.google.com/maps/search/?api=1&query=Igreja+A+Luz+do+Mundo+Elvas+Portugal+La+Luz+Del+Mundo'),
      { name: 'OpenStreetMap · Rua do Emigrante', url: 'https://www.openstreetmap.org/way/146920853' },
      { name: 'A Luz do Mundo · Portugal', url: elvasGreeting.url },
    ],
    schedules: [], destinations: [elvasGreeting],
  },
  {
    slug: 'st-sao-tome', name: 'São Tomé', locality: 'São Tomé',
    country_code: 'ST', region: 'Santo Tomé y Príncipe', time_zone: 'Africa/Sao_Tome',
    address: '8PJG+778, São Tomé, São Tomé e Príncipe',
    latitude: 0.33068911, longitude: 6.7256828,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      localListing('https://www.google.com/maps/search/?api=1&query=Igreja+do+Deus+Vivo+Coluna+e+Apoio+da+Verdade+A+Luz+do+Mundo+8PJG%2B778+S%C3%A3o+Tom%C3%A9'),
      { name: 'Cybo · Directorio de São Tomé', url: 'https://paginasamarelas.cybo.com/ST-biz/igreja-do-deus-vivo-coluna-e-apoio-da' },
      { name: 'OpenStreetMap · Rua 3 de Fevereiro', url: 'https://www.openstreetmap.org/way/167105961' },
    ],
    schedules: [], destinations: [],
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
      recordingSource(brusselsOutreach),
      recordingSource(brusselsChoir),
      recordingSource(brusselsMayGreeting),
    ],
    schedules: [],
    destinations: [brusselsOutreach, brusselsChoir, brusselsMayGreeting],
  },
  {
    slug: 'nl-amsterdam', name: 'Ámsterdam', locality: 'Amsterdam',
    country_code: 'NL', region: 'Holanda Septentrional, Países Bajos', time_zone: 'Europe/Amsterdam',
    address: 'Haarlemmerweg 527, 1055 PL Amsterdam',
    latitude: 52.3844571, longitude: 4.8547132,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      localListing('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Columna+y+Apoyo+de+la+Verdad+Amsterdam+Nederland'),
      { name: 'LLDM News · Reportaje en Ámsterdam', url: 'https://lldmnews.com/4363-2/' },
      congregation('https://www.facebook.com/LLDMPaisesBajos/'),
      { name: 'PDOK · Dirección BAG 0363200000119833', url: 'https://api.pdok.nl/bzk/locatieserver/search/v3_1/lookup?id=adr-be4957513ad92be1d198d950bbe95fbf' },
      { name: 'OpenStreetMap · Haarlemmerweg 527', url: 'https://www.openstreetmap.org/node/2808544515' },
    ],
    schedules: [], destinations: [],
  },
  {
    slug: 'it-roma-pigneto', name: 'Roma · Pigneto', locality: 'Pigneto',
    country_code: 'IT', region: 'Lacio, Italia', time_zone: 'Europe/Rome',
    address: 'Via Capitan Ottobono 9, 00176 Roma RM, Italia',
    latitude: 41.8872095, longitude: 12.5355086,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      localListing('https://www.google.com/maps/search/?api=1&query=La+Luce+del+Mondo+via+Pigneto+Roma+Iglesia+LLDM'),
      { name: 'OpenStreetMap · La Luce del Mondo', url: 'https://www.openstreetmap.org/node/7236635261' },
      { name: 'LLDM News · Reportaje de Roma', url: 'https://lldmnews.com/4651-2/' },
    ],
    schedules: [], destinations: [],
  },
  {
    slug: 'it-milan', name: 'Milán', locality: 'Milano',
    country_code: 'IT', region: 'Lombardía, Italia', time_zone: 'Europe/Rome',
    address: 'Via Melchiorre Gioia 86, 20125 Milano MI, Italia',
    latitude: 45.49161007, longitude: 9.20363726,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      localListing('https://www.google.com/maps/search/?api=1&query=Chiesa+La+Luce+del+Mondo+86+Via+Melchiorre+Gioia+Milano+Italia'),
      congregation('https://www.facebook.com/profile.php?id=100064689636546&sk=about_contact_and_basic_info'),
      { name: 'Comune di Milano · Numeración cívica de Via Melchiorre Gioia', url: 'https://dati.comune.milano.it/dataset/ds634-numeri-civici-coordinate' },
      { name: 'OpenStreetMap · Via Melchiorre Gioia', url: 'https://www.openstreetmap.org/way/264931695' },
      recordingSource(milanCentenary),
    ],
    schedules: [], destinations: [milanCentenary],
  },
  {
    slug: 'it-turin-moncalieri', name: 'Turín · Moncalieri', locality: 'Moncalieri',
    country_code: 'IT', region: 'Piamonte, Italia', time_zone: 'Europe/Rome',
    address: 'Corso Fratelli Rosselli 2, 10024 Moncalieri TO, Italia',
    latitude: 45.01678754, longitude: 7.66509875,
    precision: 'street', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      localListing('https://www.google.com/maps/search/?api=1&query=Chiesa+La+Luce+Del+Mondo+Corso+Fratelli+Rosselli+2+Torino&query_place_id=ChIJR2w5Mt4TiEcRCOdmVCMNetA'),
      congregation('https://www.facebook.com/lldmtorino/reels/'),
      { name: 'OpenStreetMap · Corso Fratelli Rosselli', url: 'https://www.openstreetmap.org/way/58779942' },
      { name: 'OpenStreetMap · Límite del municipio de Moncalieri', url: 'https://www.openstreetmap.org/relation/43843' },
      recordingSource(turinDecemberRecording),
      recordingSource(turinPoHymn),
    ],
    schedules: [], destinations: [turinDecemberRecording, turinPoHymn],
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
      recordingSource(torontoAnniversary),
      recordingSource(torontoChoir),
    ],
    schedules: [],
    destinations: [
      torontoAnniversary,
      torontoChoir,
      { id: 'ca-on-toronto-north-york-facebook', provider: 'facebook', kind: 'channel', url: torontoPage, state: 'unknown' },
    ],
  },
  {
    slug: 'gb-london-old-kent-road', name: 'Londres · Old Kent Road', locality: 'Old Kent Road',
    country_code: 'GB', region: 'Inglaterra, Reino Unido', time_zone: 'Europe/London',
    address: '155 Old Kent Road, London SE1 5UT',
    latitude: 51.4917185, longitude: -0.0817398,
    precision: 'building', position_attribution: 'osm', reviewed_on: '2026-11-30',
    sources: [
      { name: 'Centenario · Templo de Old Kent Road', url: 'https://www.lldmcentenario.org/londres-se-une-a-la-festividad-del-centenario/' },
      southLondonAnnualReport,
      { name: 'Charity Commission · Dirección registrada', url: 'https://register-of-charities.charitycommission.gov.uk/en/charity-search/-/charity-details/5020629/contact-information' },
      localListing('https://www.google.com/maps/search/?api=1&query=La+Luz+Del+Mundo+Old+Kent+Road+church+Southwark+London'),
      { name: 'OpenStreetMap · Edificio del templo', url: 'https://www.openstreetmap.org/way/455961865' },
      recordingSource(oldKentCentennial),
      recordingSource(oldKentAprilRecording),
      recordingSource(oldKentCentennialTestimony),
    ],
    schedules: [], destinations: [oldKentCentennial, oldKentAprilRecording, oldKentCentennialTestimony],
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
      southLondonAnnualReport,
      recordingSource(lewishamHistory),
    ],
    schedules: [],
    destinations: [lewishamHistory],
  },
]
