const reviewedOn = '2026-11-30'
const buenosAiresZone = 'America/Argentina/Buenos_Aires'
const northeastZone = 'America/Argentina/Cordoba'
const nationalArchive = 'https://www.facebook.com/LaLuzDelMundoArgentina/reels/'
const buenosAiresArchive = 'https://www.facebook.com/lldm.buenosairesarg/reels/'
const nationalPublisher = 'La Luz del Mundo · Argentina'
const buenosAiresPublisher = 'La Luz del Mundo · Buenos Aires'

function locality(id, latitude, longitude) {
  return {
    latitude, longitude, precision: 'locality', position_attribution: 'geonames',
    source: { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` },
  }
}

function street(id, latitude, longitude, label) {
  return {
    latitude, longitude, precision: 'street', position_attribution: 'osm',
    source: { name: `OpenStreetMap · ${label}`, url: `https://www.openstreetmap.org/way/${id}` },
  }
}

function recording(id, videoId, label) {
  return { id, label, url: `https://www.facebook.com/reel/${videoId}/`, kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn }
}

const castilloBaptism = recording('ar-rafael-castillo-baptism-recording', '1518394299522218', 'Grabación · Bautismos en Rafael Castillo')
const corrientesGreeting = recording('ar-corrientes-greeting-recording', '738858364003183', 'Grabación · Saludo de Corrientes')
const mendozaGreeting = recording('ar-mendoza-greeting-recording', '1378273113417294', 'Grabación · Saludo de Mendoza')
const mendozaSignLanguage = recording('ar-mendoza-sign-language-recording', '293820939717933', 'Grabación · Lengua de señas')

export const argentinaCongregations = [
  {
    slug: 'ar-buenos-aires', name: 'Buenos Aires · Rafael Castillo', locality: 'Rafael Castillo',
    region: 'Provincia de Buenos Aires, Argentina', time_zone: buenosAiresZone,
    address: 'Coronel Aguirre 2519, Rafael Castillo, Buenos Aires, Argentina',
    point: street(761321674, -34.70498138, -58.62945882, 'Templo en Rafael Castillo'),
    sources: [
      { name: 'OpenStreetMap · Numeración en Coronel Aguirre', url: 'https://www.openstreetmap.org/way/827924771' },
      { name: 'LLDM News · Escuela dominical en Rafael Castillo', url: 'https://lldmnews.com/689-2/' },
      { name: 'Google Maps · Ficha pública en Coronel Aguirre', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Rafael+Castillo+Coronel+Aguirre+2519+La+Matanza+Argentina' },
      { name: 'Página regional · Buenos Aires', url: buenosAiresArchive },
      { name: 'La Luz del Mundo Argentina · Bautismos en Rafael Castillo', url: castilloBaptism.url },
    ],
    destinations: [castilloBaptism],
  },
  {
    slug: 'ar-caba-villa-lugano', name: 'Buenos Aires · Villa Lugano', locality: 'Villa Lugano',
    region: 'Ciudad Autónoma de Buenos Aires, Argentina', time_zone: buenosAiresZone,
    address: 'Avenida Castañares 5030, Ciudad Autónoma de Buenos Aires, Argentina',
    point: street(419760553, -34.6681485, -58.4741209, 'Numeración en Avenida Castañares'),
    sources: [
      { name: 'Ciudad de Buenos Aires · Normalizador de direcciones', url: 'https://servicios.usig.buenosaires.gob.ar/normalizar/?direccion=CASTA%C3%91ARES+5030' },
      { name: 'Google Maps · Ficha pública de Villa Lugano', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Av.+Casta%C3%B1ares+5030+Villa+Lugano+CABA+Argentina' },
      { name: 'La Luz del Mundo Argentina · Publicación de Villa Lugano', url: 'https://www.facebook.com/reel/1501951681677628/' },
    ],
  },
  {
    slug: 'ar-ba-virrey-del-pino', name: 'Buenos Aires · Virrey del Pino', locality: 'Virrey del Pino',
    region: 'Provincia de Buenos Aires, Argentina', time_zone: buenosAiresZone,
    address: 'José María Cortina 12188, Virrey del Pino, Buenos Aires, Argentina',
    point: street(924470351, -34.8963872, -58.7007873, 'Numeración en José María Cortina'),
    sources: [
      { name: 'Google Maps · Ficha pública en José María Cortina', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Virrey+del+Pino&query_place_id=ChIJ3fcO7fjdvJURuhHi3IAJ7_I' },
      { name: 'Georef · Dirección en Virrey del Pino', url: 'https://apis.datos.gob.ar/georef/api/v2.1/direcciones?direccion=Jos%C3%A9+Mar%C3%ADa+Cortina+12188&provincia=06&departamento=06427&max=5' },
    ],
  },
  {
    slug: 'ar-ba-alejandro-korn', name: 'Buenos Aires · Alejandro Korn', locality: 'Alejandro Korn',
    region: 'Provincia de Buenos Aires, Argentina', time_zone: buenosAiresZone,
    address: 'Mansilla 902, Alejandro Korn, Buenos Aires, Argentina',
    point: street(52378476, -34.9802637, -58.3926111, 'Calle Mansilla'),
    sources: [
      { name: 'Google Maps · Ficha pública en Mansilla', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Alejandro+Korn&query_place_id=ChIJWXTz5GYtvZURdHnCHueQRVc' },
      { name: 'Georef · Dirección en Alejandro Korn', url: 'https://apis.datos.gob.ar/georef/api/v2.1/direcciones?direccion=Mansilla+902&provincia=Buenos+Aires&max=10' },
    ],
  },
  {
    slug: 'ar-corrientes', name: 'Corrientes', locality: 'Corrientes',
    region: 'Corrientes, Argentina', time_zone: northeastZone,
    address: 'F5GC+F3, Corrientes, Argentina',
    point: street(1070300007, -27.52361328, -58.82988626, 'Calle de Corrientes'),
    sources: [
      { name: 'Página regional · Chaco y Corrientes', url: 'https://www.facebook.com/100064802320174/about_contact_and_basic_info/' },
      { name: 'Google Maps · Ficha pública en Corrientes', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Corrientes+Capital+Argentina' },
      { name: 'Congregación de Corrientes · Saludo', url: corrientesGreeting.url },
    ],
    destinations: [corrientesGreeting],
  },
  {
    slug: 'ar-mendoza', name: 'Mendoza · Guaymallén', locality: 'Guaymallén',
    region: 'Mendoza, Argentina', time_zone: 'America/Argentina/Mendoza',
    address: 'José Hernández 1857, Guaymallén, Mendoza, Argentina',
    point: street(163088698, -32.87117656, -68.80379168, 'Calle José Hernández'),
    sources: [
      { name: 'Congregación de Mendoza · Información pública', url: 'https://www.facebook.com/100064868013290/about_contact_and_basic_info/' },
      { name: 'La Luz del Mundo Argentina · Publicación de Mendoza', url: 'https://www.facebook.com/reel/1657735945795867/' },
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Mendoza+Argentina&query_place_id=ChIJ6Uy1EykPfpYRpb6OPRdXUBY' },
      { name: 'Georef · José Hernández 1857', url: 'https://apis.datos.gob.ar/georef/api/v2.1/direcciones?direccion=Jos%C3%A9+Hern%C3%A1ndez+1857&provincia=Mendoza&departamento=Guaymall%C3%A9n&max=5' },
      { name: 'Congregación de Mendoza · Saludo', url: mendozaGreeting.url },
      { name: 'Congregación de Mendoza · Lengua de señas', url: mendozaSignLanguage.url },
    ],
    destinations: [mendozaGreeting, mendozaSignLanguage],
  },
  {
    slug: 'ar-misiones-posadas', name: 'Posadas', locality: 'Posadas',
    region: 'Misiones, Argentina', time_zone: northeastZone,
    point: locality(3429886, -27.39184, -55.92379),
    sources: [
      { name: 'Congregación de Posadas · Información pública', url: 'https://www.facebook.com/61557152223033/about_contact_and_basic_info/' },
      { name: 'Google Maps · Consulta de lugares en Posadas', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Posadas+Misiones+Argentina' },
    ],
  },
  {
    slug: 'ar-salta', name: 'Salta', locality: 'Salta', region: 'Salta, Argentina', time_zone: 'America/Argentina/Salta',
    address: '6H54+67, Salta, Argentina',
    point: street(196242250, -24.7918657, -65.44442, 'Calle de Chasteran María'),
    sources: [
      { name: 'LLDM News · Bautismos en Salta', url: 'https://lldmnews.com/2863-2/' },
      { name: 'Google Maps · Ficha pública en Salta', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Salta+Calle+Maria+de+Chasteran+Argentina' },
    ],
  },
].map(({ point: { source, ...position }, sources, destinations = [], ...church }) => ({
  ...church, ...position, country_code: 'AR', reviewed_on: reviewedOn,
  sources: [source, ...sources], schedules: [], destinations,
}))

export const argentinaBroadcasts = [
  {
    publisher: nationalPublisher,
    ...recording('lldm-argentina-catan-sign-language-recording', '2367683880435878', 'Grabación · Lengua de señas en González Catán'),
  },
  {
    publisher: buenosAiresPublisher,
    ...recording('lldm-argentina-tucuman-mission-recording', '812105476395578', 'Grabación · Saludo de Tucumán'),
  },
  {
    publisher: nationalPublisher,
    ...recording('lldm-argentina-choir-excerpt', '1393884389374808', 'Extracto · Coro de Argentina'),
  },
  {
    id: 'lldm-argentina-reels', publisher: nationalPublisher, label: 'Archivo de videos', url: nationalArchive,
    kind: 'channel', provider: 'facebook', state: 'unknown', reviewed_on: reviewedOn,
  },
  {
    publisher: buenosAiresPublisher,
    ...recording('lldm-buenos-aires-december-baptism-recording', '1071612293975942', 'Grabación · Bautismos · dic. 2023'),
  },
  {
    id: 'lldm-buenos-aires-reels', publisher: buenosAiresPublisher, label: 'Archivo de videos', url: buenosAiresArchive,
    kind: 'channel', provider: 'facebook', state: 'unknown', reviewed_on: reviewedOn,
  },
]
