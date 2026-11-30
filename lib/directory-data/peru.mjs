const reviewedOn = '2026-11-30'
const nationalArchive = 'https://www.facebook.com/LaLuzDelMundoPeru/reels/'
const limaSundaySchool = 'https://www.facebook.com/LaLuzdelMundoLima/videos/459993521361627/'
const limaGreeting = 'https://www.facebook.com/LaLuzdelMundoLima/videos/saludo-iglesia-lima-per%C3%BA-diciembre-2021/766899940842602/'
const trujilloGreeting = 'https://www.facebook.com/100069787945989/videos/la-iglesia-la-luz-del-mundo-de-la-ciudad-de-trujillo-del-departamento-la-liberta/233779118873426/'
const nationalWelcome = 'https://www.facebook.com/reel/4051024655109925/'

function osm(id, latitude, longitude, precision = 'street') {
  return {
    latitude, longitude, precision, position_attribution: 'osm',
    source: { name: 'OpenStreetMap · Referencia del mapa', url: `https://www.openstreetmap.org/${id}` },
  }
}

function locality(id, latitude, longitude) {
  return {
    latitude, longitude, precision: 'locality', position_attribution: 'geonames',
    source: { name: 'GeoNames · Punto de la ciudad', url: `https://www.geonames.org/${id}/` },
  }
}

function recording(id, url, label) {
  return { id, url, label, provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: reviewedOn }
}

export const peruCongregations = [
  {
    slug: 'pe-arequipa-paucarpata', name: 'Arequipa · Paucarpata', locality: 'Paucarpata', region: 'Arequipa, Perú',
    address: 'Malecón Arica A-27, Paucarpata 04008, Arequipa, Perú',
    point: osm('way/549041097', -16.4259783, -71.5044167),
    sources: [
      { name: 'Congregación de Arequipa · Dirección publicada', url: 'https://www.facebook.com/people/Iglesia-La-Luz-del-Mundo-Arequipa/100079039879641/' },
      { name: 'Google Maps · Ficha pública en Paucarpata', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Paucarpata+Malec%C3%B3n+de+Arica+A+27+Arequipa+Per%C3%BA' },
    ],
  },
  {
    slug: 'pe-cajamarca', name: 'Cajamarca', locality: 'Cajamarca', region: 'Cajamarca, Perú',
    address: 'Jirón Mariscal Cáceres 677, Cajamarca, Perú',
    point: osm('way/95227994', -7.1745628, -78.5064414),
    sources: [
      { name: 'Congregación de Cajamarca · Dirección publicada', url: 'https://www.facebook.com/332271604051460/about/' },
      { name: 'Google Maps · Ficha pública en Mariscal Cáceres', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+Del+Dios+Vivo+Columna+y+Apoyo+de+La+Verdad+La+Luz+Del+Mundo+Cajamarca&query_place_id=ChIJaybRJehbspER_brZfrXA9W8' },
    ],
  },
  {
    slug: 'pe-cusco', name: 'Cusco', locality: 'Cusco', region: 'Cusco, Perú',
    address: 'FXRV+XRQ, Cusco, Perú',
    point: osm('way/864244397', -13.50774397, -72.00535661),
    sources: [
      { name: 'Google Maps · Ficha pública en Tica Tica', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Columna+y+Apoyo+de+la+Verdad+Cusco+Per%C3%BA' },
    ],
  },
  {
    slug: 'pe-huaral', name: 'Huaral', locality: 'Huaral', region: 'Lima, Perú',
    address: 'Av. los Naturales 632, Huaral 15201, Perú',
    point: osm('way/1375859672', -11.4865442, -77.2052860),
    sources: [
      { name: 'LLDM News · Reportaje de la congregación', url: 'https://lldmnews.com/2887-2/' },
      { name: 'Congregación de Huaral', url: 'https://www.facebook.com/61553683142543/live/' },
      { name: 'Google Maps · Ficha pública en Los Naturales', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Huaral+Lima&query_place_id=ChIJF-XZGdyLBpERFfSvCIchbZg' },
    ],
  },
  {
    slug: 'pe-lima', name: 'Lima · San Martín de Porres', locality: 'San Martín de Porres', region: 'Lima, Perú',
    address: 'Avenida Perú 1505, San Martín de Porres, 15101 Lima',
    point: osm('node/12362902515', -12.032819, -77.0617863),
    sources: [
      { name: 'Firmania · Congregación de Lima', url: 'https://firmania.com.pe/lima/iglesia-la-luz-del-mundo-lima-51780' },
      { name: 'WorldOrgs · Directorio local', url: 'https://pe.worldorgs.com/catalogar/cercado-de-lima/iglesia/iglesia-la-luz-del-mundo-lima' },
      { name: 'Congregación de Lima · Dirección publicada', url: 'https://www.facebook.com/LaLuzdelMundoLima/about/' },
      { name: 'Ministerio de Justicia · Registro 059-2017-JUS/RER', url: 'https://www.gob.pe/institucion/minjus/normas-legales/1485177-92-2020-jus-dgjlr' },
      { name: 'Congregación de Lima · Escuela dominical', url: limaSundaySchool },
      { name: 'Congregación de Lima · Saludo', url: limaGreeting },
    ],
    destinations: [
      recording('pe-lima-sunday-school-excerpt', limaSundaySchool, 'Extracto · Escuela dominical'),
      recording('pe-lima-greeting-recording', limaGreeting, 'Grabación · Saludo de Lima'),
    ],
  },
  {
    slug: 'pe-tacna', name: 'Tacna · Pedregal', locality: 'Pedregal', region: 'Tacna, Perú',
    point: osm('node/5171799527', -18.0488164, -70.2418964, 'locality'),
    sources: [
      { name: 'Congregación de Tacna · Ubicación publicada', url: 'https://www.facebook.com/lldmtacna/about/' },
      { name: 'LLDM News · Bautismos en Tacna', url: 'https://lldmnews.com/5246-2/' },
    ],
  },
  {
    slug: 'pe-trujillo', name: 'Trujillo', locality: 'Trujillo', region: 'La Libertad, Perú',
    point: locality(3691175, -8.11599, -79.02998),
    sources: [
      { name: 'La Luz del Mundo Trujillo · Página local', url: 'https://www.facebook.com/100069787945989/about/' },
      { name: 'La Luz del Mundo Trujillo · Saludo', url: trujilloGreeting },
    ],
    destinations: [recording('pe-trujillo-greeting-recording', trujilloGreeting, 'Grabación · Saludo de Trujillo')],
  },
  {
    slug: 'pe-tumbes', name: 'Tumbes', locality: 'Tumbes', region: 'Tumbes, Perú',
    point: locality(3691148, -3.55592, -80.44258),
    sources: [
      { name: 'Congregación de Tumbes · Página local', url: 'https://www.facebook.com/lldmtumbes/about/' },
      { name: 'Congregación de Tumbes · Reportaje del templo', url: 'https://www.facebook.com/lldmtumbes/posts/1641366203619672/' },
    ],
  },
].map(({ point: { source, ...position }, sources, destinations = [], ...church }) => ({
  ...church, ...position, country_code: 'PE', time_zone: 'America/Lima', reviewed_on: reviewedOn,
  sources: [source, ...sources], schedules: [], destinations,
}))

export const peruBroadcasts = [
  {
    publisher: 'La Luz del Mundo · Perú',
    ...recording('lldm-peru-santa-cena-welcome', nationalWelcome, 'Grabación · Bienvenida de Santa Cena'),
  },
  {
    publisher: 'La Luz del Mundo · Perú',
    ...recording('lldm-peru-lima-centennial-recording', 'https://www.facebook.com/reel/1966286484252228/', 'Grabación · Centenario en Lima'),
  },
  {
    id: 'lldm-peru-reels', publisher: 'La Luz del Mundo · Perú', label: 'Archivo de videos',
    url: nationalArchive, provider: 'facebook', kind: 'channel', state: 'unknown', reviewed_on: reviewedOn,
  },
]
