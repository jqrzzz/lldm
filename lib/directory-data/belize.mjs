const reviewedOn = '2026-11-30'
const nationalArchive = 'https://www.facebook.com/lldmbelice/reels/'
const nationalPublisher = 'La Luz del Mundo · Belice'

function recording(id, videoId, label) {
  return { id, label, url: `https://www.facebook.com/reel/${videoId}/`, kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn }
}

function localitySource(id) {
  return { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` }
}

const pomonaChoir = recording('bz-pomona-english-song-recording', '907914096966869', 'Grabación · Canto en inglés')
const santaElenaChoir = recording('bz-santa-elena-english-song-recording', '1705481306528960', 'Grabación · Canto en inglés')
const benqueViejoRecording = recording('bz-benque-viejo-congregation-recording', '7859056154218548', 'Grabación · Congregación de Benque Viejo')
const orangeWalkInvitation = {
  id: 'bz-orange-walk-invitation-recording', label: 'Grabación · Invitación de 2024',
  url: 'https://www.facebook.com/100064281595808/videos/861395809289631/',
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
}

export const belizeCongregations = [
  {
    slug: 'bz-belize-city', name: 'Ciudad de Belice', locality: 'Ciudad de Belice', region: 'Distrito de Belice',
    address: 'GQ2V+RC9, Belize City, Belize',
    latitude: 17.5022021, longitude: -88.206564275, precision: 'street', position_attribution: 'osm',
    sources: [
      { name: 'OpenStreetMap · Mahogany Street', url: 'https://www.openstreetmap.org/way/375468402' },
      { name: 'Google Maps · Ficha pública en Mahogany Street', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Mahogany+Street+Belize+City' },
      { name: 'La Luz del Mundo Belice · Archivo nacional', url: nationalArchive },
    ],
  },
  {
    slug: 'bz-belmopan', name: 'Belmopán', locality: 'Belmopán', region: 'Cayo, Belice',
    address: '10 Tangerine St, Belmopan, Belize',
    latitude: 17.25665734, longitude: -88.77894282, precision: 'street', position_attribution: 'osm',
    sources: [
      { name: 'LLDM Centenario · Apertura en Belmopán', url: 'https://www.lldmcentenario.org/legado-historico-en-belmopan-city-belice-se-abren-las-puertas-de-un-templo-mas/' },
      { name: 'Google Maps · Ficha pública en Tangerine Street', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Belmopan+Cayo+Belize+LLDM' },
      { name: 'OpenStreetMap · Tangerine Street', url: 'https://www.openstreetmap.org/way/138275208' },
      { name: 'Congregación de Belmopán', url: 'https://www.facebook.com/100080744343081/live/' },
    ],
  },
  {
    slug: 'bz-san-pedro', name: 'San Pedro · Cayo Ambergris', locality: 'San Pedro', region: 'Distrito de Belice',
    latitude: 17.91598, longitude: -87.9659,
    sources: [
      localitySource(3581164),
      { name: 'Congregación de San Pedro', url: 'https://www.facebook.com/100068639547019/live/' },
      { name: 'Google Maps · Ficha pública en San Pedro', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Angel+Coral+Street+San+Pedro+Belize' },
    ],
  },
  {
    slug: 'bz-dangriga', name: 'Dangriga', locality: 'Dangriga', region: 'Stann Creek, Belice',
    latitude: 16.9697, longitude: -88.23313,
    sources: [
      localitySource(3582228),
      { name: 'Congregación de Dangriga', url: 'https://www.facebook.com/100066769537130/live/' },
    ],
  },
  {
    slug: 'bz-pomona', name: 'Pomona', locality: 'Pomona', region: 'Stann Creek, Belice',
    address: 'XMV2+X56, Pomona, Belize',
    latitude: 16.9947669, longitude: -88.3496124, precision: 'street', position_attribution: 'osm',
    sources: [
      { name: 'OpenStreetMap · Templo en Pomona', url: 'https://www.openstreetmap.org/node/5595543621' },
      { name: 'Google Maps · Ficha pública en Pomona', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Pomona+Stann+Creek+Belize' },
      { name: 'La Luz del Mundo Belice · Grabación de Pomona', url: pomonaChoir.url },
    ],
    destinations: [pomonaChoir],
  },
  {
    slug: 'bz-duck-run-1', name: 'Duck Run 1', locality: 'Duck Run 1', region: 'Cayo, Belice',
    address: '6X8P+X66, Duck Run 1, Cayo, Belize',
    latitude: 17.21719245, longitude: -89.01448299, precision: 'street', position_attribution: 'osm',
    sources: [
      { name: 'OpenStreetMap · Camino a Spanish Lookout', url: 'https://www.openstreetmap.org/way/599996901' },
      { name: 'Google Maps · Ficha pública en Duck Run 1', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Duck+Run+1+Cayo+Belize' },
      { name: 'Congregación de Duck Run 1', url: 'https://www.facebook.com/lldmduckrun/live/' },
    ],
  },
  {
    slug: 'bz-santa-elena', name: 'Santa Elena', locality: 'Santa Elena', region: 'Cayo, Belice',
    latitude: 17.16142, longitude: -89.05462,
    sources: [
      localitySource(3581143),
      { name: 'La Luz del Mundo Belice · Grabación de Santa Elena', url: santaElenaChoir.url },
    ],
    destinations: [santaElenaChoir],
  },
  {
    slug: 'bz-benque-viejo', name: 'Benque Viejo del Carmen', locality: 'Benque Viejo del Carmen', region: 'Cayo, Belice',
    latitude: 17.075, longitude: -89.13917,
    sources: [
      localitySource(3582662),
      { name: 'Congregación de Benque Viejo del Carmen · Información pública', url: 'https://www.facebook.com/100065051641382/about/' },
      { name: 'Google Maps · Ficha pública en Benque Viejo del Carmen', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Benque+Viejo+del+Carmen+Belize+3VF8%2B432' },
      { name: 'Congregación de Benque Viejo del Carmen · Grabación', url: benqueViejoRecording.url },
    ],
    destinations: [benqueViejoRecording],
  },
  {
    slug: 'bz-corozal', name: 'Corozal', locality: 'Corozal', region: 'Corozal, Belice',
    latitude: 18.39375, longitude: -88.38849,
    sources: [
      localitySource(3582305),
      { name: 'La Luz del Mundo Belice · Congregación de Corozal', url: 'https://www.facebook.com/lldmbelice/posts/764223805890666/' },
      { name: 'Google Maps · Ficha pública en Corozal', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+9HXW%2B39H+Corozal+Town+Belize' },
    ],
  },
  {
    slug: 'bz-orange-walk', name: 'Orange Walk', locality: 'Orange Walk', region: 'Orange Walk, Belice',
    latitude: 18.08124, longitude: -88.56328,
    sources: [
      localitySource(3581514),
      { name: 'Congregación de Orange Walk', url: 'https://www.facebook.com/100064281595808/live/' },
      { name: 'LLDM News · Bautismos en Orange Walk', url: 'https://lldmnews.com/1633-2/' },
      { name: 'Congregación de Orange Walk · Invitación de 2024', url: orangeWalkInvitation.url },
    ],
    destinations: [orangeWalkInvitation],
  },
].map(church => ({
  precision: 'locality', position_attribution: 'geonames', destinations: [],
  ...church, country_code: 'BZ', time_zone: 'America/Belize', reviewed_on: reviewedOn, schedules: [],
}))

export const belizeBroadcasts = [
  {
    publisher: nationalPublisher,
    ...recording('lldm-belize-congregations-greeting-recording', '1211529287224459', 'Grabación · Saludo de las congregaciones'),
  },
  {
    publisher: nationalPublisher,
    ...recording('lldm-belize-anniversary-recording', '1321237896684214', 'Grabación · Conmemoración nacional'),
  },
  {
    publisher: nationalPublisher,
    ...recording('lldm-belize-santa-cena-2022-recording', '1737850093263591', 'Video breve · Santa Cena 2022'),
  },
  {
    id: 'lldm-belize-national-archive', publisher: nationalPublisher, label: 'Videos de Belice',
    url: nationalArchive, kind: 'channel', provider: 'facebook', state: 'unknown', reviewed_on: reviewedOn,
  },
]
