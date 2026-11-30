const reviewedOn = '2026-11-30'
const santoDomingo = 'Santo Domingo, República Dominicana'
const laRomanaPublisher = 'https://www.facebook.com/100083143631729/about/'
const hatoArchive = 'https://www.facebook.com/lldmhatomayor/reels/'

function osm(feature, latitude, longitude) {
  return {
    latitude, longitude, precision: 'street', position_attribution: 'osm',
    source: { name: 'OpenStreetMap · Referencia de la calle', url: `https://www.openstreetmap.org/${feature}` },
  }
}

function locality(id, latitude, longitude) {
  return {
    latitude, longitude, precision: 'locality', position_attribution: 'geonames',
    source: { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` },
  }
}

function recording(id, videoId, label) {
  return {
    id, provider: 'facebook', kind: 'watch', state: 'ended', label, reviewed_on: reviewedOn,
    url: `https://www.facebook.com/reel/${videoId}/`,
  }
}

const hatoRecording = recording('do-hato-fiesta-recording', '1532378538931544', 'Grabación · Día de fiesta')
const hatoInvitation = recording('do-hato-invitation-recording', '1660492718524520', 'Grabación · Invitación a la ceremonia')
const hatoGreeting = recording('do-hato-mayor-greeting-recording', '699450589253467', 'Grabación · Saludo de aniversario')
const villaDuarteAnniversary = recording('do-villa-duarte-anniversary-recording', '1150882980545460', 'Grabación · Aniversario en Villa Duarte')
const villaDuarteProverbs = recording('do-villa-duarte-proverbs-recording', '1863617274223619', 'Grabación · Proverbios 4:18')
const bautismos = recording('do-la-romana-baptism-excerpt', '745384794073508', 'Extracto · Bautismos')
const saludo = recording('do-la-romana-ministerial-greeting', '1453691935257730', 'Grabación · Saludo ministerial')

const venues = [
  {
    slug: 'do-hato-mayor-del-rey', name: 'Hato Mayor del Rey', locality: 'Hato Mayor del Rey', region: 'Hato Mayor, República Dominicana',
    address: 'QP7W+G8, Hato Mayor del Rey, República Dominicana',
    point: osm('way/178355056', 18.76371183, -69.25416003),
    sources: [
      { name: 'Congregación de Hato Mayor · Archivo', url: hatoArchive },
      { name: 'Google Maps · Ficha pública en San Antonio', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+del+Dios+Vivo+Columna+y+Apoyo+Hato+Mayor+del+Rey&query_place_id=ChIJaf8RvUc_r44RFeJpa2Hr8hM' },
      { name: 'Congregación de Hato Mayor · Día de fiesta', url: hatoRecording.url },
      { name: 'Congregación de Hato Mayor · Invitación', url: hatoInvitation.url },
      { name: 'Congregación de Hato Mayor · Saludo de aniversario', url: hatoGreeting.url },
    ],
    destinations: [hatoRecording, hatoInvitation, hatoGreeting],
  },
  {
    slug: 'do-santo-domingo-este-la-milagrosa', name: 'Santo Domingo Este · La Milagrosa', locality: 'La Milagrosa', region: santoDomingo,
    address: 'G43Q+4X, Santo Domingo Este, República Dominicana',
    point: osm('way/28089644', 18.5027313, -69.8599930),
    sources: [
      { name: 'Ficha pública · Congregación de La Milagrosa', url: 'https://www.findglocal.com/DO/Santo-Domingo/1526659357640205/Iglesia-La-luz-del-Mundo-Rep.-Dominicana%2C-Santo-Domingo' },
      { name: 'Google Maps · Ficha pública en La Milagrosa', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Santo+Domingo+Este+La+Milagrosa&query_place_id=ChIJ80Jb5X-Ir44RbHgSF0_2FcM' },
    ],
  },
  {
    slug: 'do-villa-duarte', name: 'Santo Domingo Este · Villa Duarte', locality: 'Villa Duarte', region: santoDomingo,
    point: locality(3491944, 18.4805, -69.87685),
    sources: [
      { name: 'Congregación de Villa Duarte · Información pública', url: 'https://www.facebook.com/lldmvilladuarte/about_contact_and_basic_info' },
      { name: 'Congregación de Villa Duarte · Reels', url: 'https://www.facebook.com/lldmvilladuarte/reels/' },
      { name: 'Congregación de Villa Duarte · Aniversario', url: villaDuarteAnniversary.url },
      { name: 'Congregación de Villa Duarte · Proverbios 4:18', url: villaDuarteProverbs.url },
    ],
    destinations: [villaDuarteAnniversary, villaDuarteProverbs],
  },
  {
    slug: 'do-santiago-ciruelitos', name: 'Santiago de los Caballeros · Los Ciruelitos', locality: 'Los Ciruelitos', region: 'Santiago, República Dominicana',
    address: 'F7HQ+8V, Santiago de los Caballeros, República Dominicana',
    point: osm('way/60882546', 19.47833719, -70.71035154),
    sources: [
      { name: 'Congregación de Santiago · Información pública', url: 'https://www.facebook.com/291697681734550/about/' },
      { name: 'Google Maps · Ficha pública en Jacagua', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Santiago+de+los+Caballeros+Rep%C3%BAblica+Dominicana' },
    ],
  },
  {
    slug: 'do-la-romana', name: 'La Romana', locality: 'La Romana', region: 'La Romana, República Dominicana',
    point: locality(3500957, 18.42332, -68.96635),
    sources: [
      { name: 'Congregación de La Romana · Información pública', url: laRomanaPublisher },
      { name: 'Congregación de La Romana · Bautismos', url: bautismos.url },
      { name: 'Congregación de La Romana · Saludo ministerial', url: saludo.url },
    ],
    destinations: [bautismos, saludo],
  },
]

export const dominicanCongregations = venues.map(({ point: { source, ...position }, sources, destinations = [], ...church }) => ({
  ...church, ...position, country_code: 'DO', time_zone: 'America/Santo_Domingo', reviewed_on: reviewedOn,
  sources: [source, ...sources], schedules: [], destinations,
}))
