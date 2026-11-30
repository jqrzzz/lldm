const reviewedOn = '2026-11-30'
const nationalArchive = 'https://www.facebook.com/laluzdelmundopanama/reels/'
const nationalPublisher = 'La Luz del Mundo · Panamá'
const panama = 'Panamá, Panamá'
const bocas = 'Bocas del Toro, Panamá'

function locality(id, latitude, longitude) {
  return {
    latitude, longitude, precision: 'locality', position_attribution: 'geonames',
    source: { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` },
  }
}

function street(id, latitude, longitude, name = 'OpenStreetMap · Referencia de la calle') {
  return {
    latitude, longitude, precision: 'street', position_attribution: 'osm',
    source: { name, url: `https://www.openstreetmap.org/way/${id}` },
  }
}

function recording(id, videoId, label) {
  return { id, label, url: `https://www.facebook.com/reel/${videoId}/`, provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: reviewedOn }
}

const centenario = recording('lldm-panama-centennial-changuinola', '28760134377004971', 'Grabación · Centenario en Changuinola')
const corrienteGrande = recording('lldm-panama-corriente-grande', '3108909949292947', 'Grabación · Corriente Grande')
const chorreraChoir = recording('pa-la-chorrera-choir-recording', '970858667766407', 'Grabación · Coro de La Chorrera')
const davidRecording = recording('pa-david-anniversary-recording', '2047129706068371', 'Grabación · Aniversario')
const garzasGreeting = recording('pa-las-garzas-greeting-recording', '694731636285204', 'Grabación · Saludo de Las Garzas')
const guabitoRecording = recording('pa-guabito-anniversary-recording', '726573517165669', 'Grabación · Aniversario de Guabito')
const minaRecording = recording('pa-la-mina-congregation-recording', '816372587896898', 'Grabación · Iglesia de La Mina')
const nuevaGreeting = recording('pa-nueva-esperanza-greeting-recording', '1169967618207517', 'Grabación · Saludo de Nueva Esperanza')
const sanJoseTemple = recording('pa-arraijan-san-jose-temple-recording', '1122343488953194', 'Grabación · Templo de San José')
const tablasRecording = recording('pa-las-tablas-anniversary-recording', '1327935239070856', 'Grabación · Aniversario en Las Tablas')
const tocumenGreeting = recording('pa-tocumen-greeting-recording', '780441594184483', 'Grabación · Saludo de Tocumen')

export const panamaCongregations = [
  {
    slug: 'pa-bocas-almirante', name: 'Almirante', locality: 'Almirante', region: bocas,
    address: '7HRW+Q7R, Almirante, Bocas del Toro, Panamá',
    point: street(599423109, 9.29202536, -82.40433646, 'OpenStreetMap · Avenida 2'),
    sources: [{ name: 'Google Maps · Ficha pública y fachada de la iglesia', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Almirante+Bocas+del+Toro+Panam%C3%A1&query_place_id=ChIJUSF1BxwQpo8RM8fQL4hnvb0' }],
  },
  {
    slug: 'pa-bocas-la-barriada', name: 'Changuinola · La Barriada', locality: 'Changuinola', region: bocas,
    point: locality(3712560, 9.43, -82.52),
    sources: [{ name: 'Congregación de La Barriada · Publicaciones', url: 'https://www.findglocal.com/PA/Bocas-del-Toro/241059946090254/LLDM-La-Barriada' }],
  },
  {
    slug: 'pa-bocas-corriente-grande', name: 'Cochigró · Corriente Grande', locality: 'Corriente Grande', region: bocas,
    point: locality(3711863, 9.30554, -82.53738),
    sources: [
      { name: 'INEC · Nomenclatura de lugares poblados', url: 'https://www.inec.gob.pa/publicaciones/Default3.aspx?ID_PUBLICACION=355&ID_CATEGORIA=13&ID_SUBCATEGORIA=59' },
      { name: 'La Luz del Mundo Panamá · Congregación de Corriente Grande', url: corrienteGrande.url },
    ],
    destinations: [corrienteGrande],
  },
  {
    slug: 'pa-bocas-guabito', name: 'Guabito', locality: 'Guabito', region: bocas,
    address: 'F9VP+G8, Guabito, Panamá',
    point: street(193664076, 9.4940247, -82.6146032),
    sources: [
      { name: 'Congregación de Guabito · Información pública', url: 'https://www.facebook.com/LLDMGuabitoPanama/about_contact_and_basic_info/' },
      { name: 'Google Maps · Ficha pública en Guabito', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Guabito+Bocas+del+Toro+Panam%C3%A1' },
      { name: 'Congregación de Guabito · Aniversario', url: guabitoRecording.url },
    ],
    destinations: [guabitoRecording],
  },
  {
    slug: 'pa-bocas-la-mina', name: 'Cochigró · La Mina', locality: 'La Mina', region: bocas,
    point: locality(12199305, 9.32964, -82.56509),
    sources: [{ name: 'La Luz del Mundo Panamá · Congregación de La Mina', url: minaRecording.url }],
    destinations: [minaRecording],
  },
  {
    slug: 'pa-bocas-las-tablas', name: 'Changuinola · Las Tablas', locality: 'Las Tablas', region: bocas,
    address: 'G7W6+33H, Las Tablas, Changuinola, Panamá',
    point: street(186812774, 9.5452949, -82.7399006),
    sources: [
      { name: 'Google Maps · Ficha pública de Las Tablas', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Las+Tablas+Changuinola+Bocas+del+Toro+Panam%C3%A1' },
      { name: 'Congregación de Las Tablas · Publicación en Changuinola', url: 'https://www.facebook.com/reel/2320841825065315/' },
      { name: 'Congregación de Las Tablas · Aniversario', url: tablasRecording.url },
    ],
    destinations: [tablasRecording],
  },
  {
    slug: 'pa-bocas-san-juan', name: 'Changuinola · San Juan', locality: 'San Juan', region: bocas,
    point: locality(12202347, 9.36809, -82.51684),
    sources: [{ name: 'Google Maps · Ficha pública y fachada de la iglesia', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+San+Juan+Bocas+del+Toro+Panam%C3%A1&query_place_id=ChIJRcdnLdwTpo8Rqf5HWAapc5s' }],
  },
  {
    slug: 'pa-chiriqui-david', name: 'David', locality: 'David', region: 'Chiriquí, Panamá',
    address: 'CHMM+P9J, David, Panamá',
    point: street(89346096, 8.43417255, -82.41661541),
    sources: [
      { name: 'Congregación de David · Información pública', url: 'https://www.facebook.com/100071068244204/about_contact_and_basic_info/' },
      { name: 'Google Maps · Ficha pública en David', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+David+Chiriqu%C3%AD+Panam%C3%A1' },
      { name: 'Congregación de David · Aniversario', url: davidRecording.url },
    ],
    destinations: [davidRecording],
  },
  {
    slug: 'pa-la-chorrera', name: 'La Chorrera', locality: 'La Chorrera', region: 'Panamá Oeste, Panamá',
    address: 'V6MH+V49, La Chorrera, Panamá',
    point: street(737729613, 8.8846423, -79.7718626, 'OpenStreetMap · Calle Luis Martínez'),
    sources: [
      { name: 'La Luz del Mundo · Inauguración del templo', url: 'https://lldm.org/inauguracion-de-nuevos-templos-en-la-luz-del-mundo/' },
      { name: 'Ficha local · Avenida Tuis Martins', url: 'https://pa.near-place.com/iglesia-la-luz-del-mundo-la-chorrera-panama-avenida-tuis-martins-la-chorrera' },
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+La+Chorrera+Panam%C3%A1' },
      { name: 'Página de la congregación', url: 'https://www.facebook.com/LLDMLaChorreraPanama/' },
      { name: 'Congregación de La Chorrera · Coro', url: chorreraChoir.url },
    ],
    destinations: [chorreraChoir],
  },
  {
    slug: 'pa-panama-las-garzas', name: 'Ciudad de Panamá · Las Garzas', locality: 'Las Garzas', region: panama,
    address: '4PGX+45, Panamá',
    point: street(256068343, 9.1254393, -79.2520559),
    sources: [
      { name: 'Congregación de Las Garzas · Información pública', url: 'https://www.facebook.com/100086077309654/about_contact_and_basic_info/' },
      { name: 'Google Maps · Ficha pública en Calle 78', url: 'https://www.google.com/maps/search/?api=1&query=IGLESIA+LA+LUZ+DEL+MUNDO+Las+Garzas+Calle+78+Pacora+Panama' },
      { name: 'Congregación de Las Garzas · Saludo', url: garzasGreeting.url },
    ],
    destinations: [garzasGreeting],
  },
  {
    slug: 'pa-panama-las-mananitas', name: 'Ciudad de Panamá · Las Mañanitas', locality: 'Las Mañanitas', region: panama,
    address: '3HXQ+5VW, Las Mañanitas, Panamá',
    point: street(176381684, 9.0978821, -79.4103206, 'OpenStreetMap · Calle Unamuno'),
    sources: [
      { name: 'Google Maps · Ficha pública en Las Mañanitas', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+387-4111+Las+Ma%C3%B1anitas+Panam%C3%A1' },
      { name: 'Ficha local · Congregación en Panamá', url: 'https://pa.near-place.com/iglesia-la-luz-del-mundo-cermeno-campana-panama' },
    ],
  },
  {
    slug: 'pa-panama-nueva-esperanza', name: 'Ciudad de Panamá · Nueva Esperanza', locality: 'Nueva Esperanza', region: panama,
    address: '4M39+844, Nueva Esperanza, Panamá',
    point: street(180454810, 9.1028735, -79.332071),
    sources: [
      { name: 'OpenStreetMap · Barrio Nueva Esperanza', url: 'https://www.openstreetmap.org/node/7779726950' },
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+Nueva+Esperanza+Panam%C3%A1' },
      { name: 'Congregación de Nueva Esperanza · Información pública', url: 'https://www.facebook.com/100083604151091/about_contact_and_basic_info/' },
      { name: 'Congregación de Nueva Esperanza · Saludo', url: nuevaGreeting.url },
    ],
    destinations: [nuevaGreeting],
  },
  {
    slug: 'pa-panama-tocumen', name: 'Ciudad de Panamá · Tocumen', locality: 'Tocumen', region: panama,
    address: '4J2G+GM, Tocumen, Panamá',
    point: street(621528524, 9.10145229, -79.37332157, 'OpenStreetMap · Calle Setetule'),
    sources: [
      { name: 'LLDM News · Reportaje de la congregación', url: 'https://lldmnews.com/2438-2/' },
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Tocumen+Panam%C3%A1' },
      { name: 'Congregación de Tocumen · Archivo', url: 'https://www.facebook.com/LldmTocumen/reels/' },
      { name: 'Congregación de Tocumen · Saludo', url: tocumenGreeting.url },
    ],
    destinations: [tocumenGreeting],
  },
  {
    slug: 'pa-panama-oeste-arraijan-san-jose', name: 'Arraiján · San José', locality: 'Nuevo Arraiján', region: 'Panamá Oeste, Panamá',
    address: 'W7H7+VG, Nuevo Arraiján, Panamá',
    point: street(383896096, 8.929664, -79.7360617),
    sources: [
      { name: 'La Luz del Mundo · Templo de San José', url: sanJoseTemple.url },
      { name: 'Google Maps · Ficha pública en Nuevo Arraiján', url: 'https://www.google.com/maps/search/?api=1&query=Templo+de+La+Luz+del+Mundo+San+Jos%C3%A9+de+Arraij%C3%A1n+Panam%C3%A1' },
    ],
    destinations: [sanJoseTemple],
  },
  {
    slug: 'pa-veraguas-santiago', name: 'Santiago de Veraguas', locality: 'Santiago de Veraguas', region: 'Veraguas, Panamá',
    address: '423P+MG, Santiago, Veraguas, Panamá',
    point: street(193174382, 8.10397817, -80.96372992),
    sources: [
      { name: 'Congregación de Santiago de Veraguas · Información pública', url: 'https://www.facebook.com/61574078276945/about_contact_and_basic_info/' },
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Santiago+Veraguas+Panam%C3%A1' },
    ],
  },
].map(({ point: { source, ...position }, sources, destinations = [], ...church }) => ({
  ...church, ...position, country_code: 'PA', time_zone: 'America/Panama', reviewed_on: reviewedOn,
  sources: [source, ...sources], schedules: [], destinations,
}))

export const panamaBroadcasts = [
  { publisher: nationalPublisher, ...centenario },
  {
    id: 'lldm-panama-reels', publisher: nationalPublisher, label: 'Archivo de videos',
    url: nationalArchive, provider: 'facebook', kind: 'channel', state: 'unknown', reviewed_on: reviewedOn,
  },
]
