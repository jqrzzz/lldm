const reviewedOn = '2026-11-30'
const biokoNorte = 'Bioko Norte, Guinea Ecuatorial'

function recording(id, label, url) {
  return { id, label, url, kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn }
}

const bataSundaySchool = recording('gq-bata-sunday-school-excerpt', 'Extracto · Escuela dominical',
  'https://www.facebook.com/LLDMBataGuineaEcuatorial/videos/1898338470699358/')
const bataInauguration = recording('gq-bata-temple-inauguration-recording', 'Grabación · Inauguración del templo',
  'https://www.facebook.com/100064986181868/videos/1769506184182004/')
const bataHistory = recording('gq-bata-history-recording', 'Grabación · Historia de Bata',
  'https://www.facebook.com/reel/1011135331407923/')
const bataPresentation = recording('gq-bata-presentation-recording', 'Grabación · Presentación en Bata',
  'https://www.facebook.com/100064986181868/videos/4637266909893649/')
const bataCentenaryArt = recording('gq-bata-centenary-art-recording', 'Grabación · Arte del Centenario',
  'https://www.facebook.com/LLDMBataGuineaEcuatorial/videos/arte-del-centenario-ni%C3%B1ez-de-batadesde-%C3%A1frica-la-ni%C3%B1ez-de-bata-tambi%C3%A9n-celebra-1/1530060021990076/')
const elaNguemaChoir = recording('gq-ela-nguema-choir-recording', 'Grabación · Coro de Ela Nguema',
  'https://www.facebook.com/reel/1521010919525711/')
const elaNguemaHistory = recording('gq-ela-nguema-history-recording', 'Grabación · Historia de Ela Nguema',
  'https://www.facebook.com/reel/2156337898269738/')
const elaNguemaDayOfJoy = recording('gq-ela-nguema-day-of-joy-recording', 'Grabación · Día de Alegría',
  'https://www.facebook.com/61553222822488/videos/382008304914467/')
const timbabeChoir = recording('gq-timbabe-choir-recording', 'Grabación · Oh Creador',
  'https://www.facebook.com/100064780990674/videos/790374518712556/')
const mongoBibleStudy = recording('gq-niefang-mongo-bible-study-recording', 'Grabación · Estudio bíblico',
  'https://www.facebook.com/reel/1697122284658844/')

export const equatorialGuineaCongregations = [
  {
    slug: 'gq-bata', name: 'Bata', locality: 'Bata', region: 'Litoral, Guinea Ecuatorial',
    address: 'VQ4Q+GHW, Bata, Guinea Ecuatorial',
    latitude: 1.85642346, longitude: 9.78909864, precision: 'street', position_attribution: 'osm',
    sources: [
      { name: 'OpenStreetMap · Carretera de Circunvalación de Bata', url: 'https://www.openstreetmap.org/way/623682973' },
      { name: 'Congregación de Bata · Información pública', url: 'https://www.facebook.com/LLDMBataGuineaEcuatorial/about/' },
      { name: 'LLDM News · Congregación de Bata', url: 'https://lldmnews.com/crece-la-luz-del-mundo-en-bata-sorprendente-aumento-de-fieles-en-africa/' },
      { name: 'Google Maps · Ficha pública de Bata', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+LLDM+Cruce+Sialo+Bata+Guinea+Ecuatorial' },
      { name: 'Congregación de Bata · Escuela dominical', url: bataSundaySchool.url },
      { name: 'Congregación de Bata · Inauguración', url: bataInauguration.url },
      { name: 'Congregación de Bata · Historia de la congregación', url: bataHistory.url },
      { name: 'Congregación de Bata · Presentación', url: bataPresentation.url },
      { name: 'Congregación de Bata · Arte del Centenario', url: bataCentenaryArt.url },
    ],
    destinations: [bataSundaySchool, bataInauguration, bataHistory, bataPresentation, bataCentenaryArt],
  },
  {
    slug: 'gq-malabo', name: 'Malabo · Ela Nguema', locality: 'Ela Nguema', region: biokoNorte,
    address: 'QR42+46, Malabo, Guinea Ecuatorial',
    latitude: 3.75517952, longitude: 8.8006172, precision: 'street', position_attribution: 'osm',
    sources: [
      { name: 'OpenStreetMap · Tramo de Calle Moka Bioko', url: 'https://www.openstreetmap.org/way/197139838' },
      { name: 'Congregación de Ela Nguema · Calle Moka Bioko 322', url: 'https://www.facebook.com/61553222822488/about/' },
      { name: 'Google Maps · Ficha pública en Ela Nguema', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Malabo+Guinea+Ecuatorial' },
      { name: 'Centenario · Malabo', url: 'https://www.lldmcentenario.org/en-malabo-florece-la-alegria-del-centenario/' },
      { name: elaNguemaChoir.label, url: elaNguemaChoir.url },
      { name: elaNguemaHistory.label, url: elaNguemaHistory.url },
      { name: elaNguemaDayOfJoy.label, url: elaNguemaDayOfJoy.url },
    ],
    destinations: [elaNguemaChoir, elaNguemaHistory, elaNguemaDayOfJoy],
  },
  {
    slug: 'gq-malabo-timbabe', name: 'Malabo · Timbabé', locality: 'Malabo', region: biokoNorte,
    latitude: 3.75578, longitude: 8.78166,
    sources: [
      { name: 'GeoNames · Malabo', url: 'https://www.geonames.org/2309527/' },
      { name: 'Centenario · Templo de Timbabé', url: 'https://www.lldmcentenario.org/profundas-ensenanzas-doctrinales-a-los-fieles-en-guinea-ecuatorial/' },
      { name: 'Real Equatorial Guinea · Distrito urbano 5 de Malabo', url: 'https://realequatorialguinea.com/destacado/politica/inaugurada-la-carretera-sampaka-timbabe-en-malabo/' },
      { name: 'La Luz del Mundo Malabo · Coro de Timbabé', url: timbabeChoir.url },
    ],
    destinations: [timbabeChoir],
  },
  {
    slug: 'gq-niefang-mongo', name: 'Niefang · Mongó', locality: 'Distrito de Niefang', region: 'Centro Sur, Guinea Ecuatorial',
    latitude: 1.8617, longitude: 10.1473,
    sources: [
      { name: 'GeoNames · Distrito de Niefang', url: 'https://www.geonames.org/12168421/' },
      { name: 'La Luz del Mundo Bata · Escuela dominical en Mongó', url: 'https://www.facebook.com/LLDMBataGuineaEcuatorial/posts/1415809193928607/' },
      { name: 'La Luz del Mundo Bata · Estudio bíblico en Mongó', url: mongoBibleStudy.url },
    ],
    destinations: [mongoBibleStudy],
  },
].map(church => ({
  precision: 'locality', position_attribution: 'geonames', destinations: [],
  ...church, country_code: 'GQ', time_zone: 'Africa/Malabo', reviewed_on: reviewedOn, schedules: [],
}))

export const equatorialGuineaBroadcasts = [
  {
    publisher: 'La Luz del Mundo · Bata',
    ...recording('lldm-bata-africa-outreach-recording', 'Grabación · Evangelización en África',
      'https://www.facebook.com/reel/1084426310735977/'),
  },
  {
    publisher: 'La Luz del Mundo · Bata',
    ...recording('lldm-bata-africa-centenary-recording', 'Grabación · África celebra el Centenario',
      'https://www.facebook.com/LLDMBataGuineaEcuatorial/videos/%C3%A1frica-celebra-el-centenariolaluzdelmundo-centenariolldm-100a%C3%B1osdeesperanzaysalv/1259899372722705/'),
  },
  {
    publisher: 'La Luz del Mundo · Malabo',
    ...recording('lldm-malabo-anniversary-recording', 'Grabación · Aniversario',
      'https://www.facebook.com/100064780990674/videos/1263160847751701/'),
  },
  {
    publisher: 'La Luz del Mundo · Ela Nguema',
    ...recording('lldm-malabo-may-2026-baptism-recording', 'Grabación · Bautismos en Malabo',
      'https://www.facebook.com/reel/2192004948279476/'),
  },
  {
    publisher: 'La Luz del Mundo · Ela Nguema',
    ...recording('lldm-africa-un-grande-honor-recording', 'Grabación · Un Grande Honor',
      'https://www.facebook.com/61553222822488/videos/1338604854888758/'),
  },
  {
    publisher: 'La Luz del Mundo · Bata',
    ...recording('lldm-luanda-baptism-recording', 'Grabación · Bautismos en Luanda, Angola',
      'https://www.facebook.com/100064986181868/videos/2509306846199633/'),
  },
]
