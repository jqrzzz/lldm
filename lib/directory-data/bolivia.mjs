const reviewedOn = '2026-11-30'
const nationalPublisher = 'La Luz del Mundo · Bolivia'
const beni = 'Beni, Bolivia'
const santaCruz = 'Santa Cruz, Bolivia'

function locality(id, latitude, longitude) {
  return {
    latitude, longitude, precision: 'locality', position_attribution: 'geonames',
    source: { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` },
  }
}

function osm(feature, latitude, longitude, label, precision = 'street') {
  return {
    latitude, longitude, precision, position_attribution: 'osm',
    source: { name: `OpenStreetMap · ${label}`, url: `https://www.openstreetmap.org/${feature}` },
  }
}

function recording(id, url, label) {
  return { id, url, label, provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: reviewedOn }
}

const riberaltaGreeting = recording('bo-riberalta-greeting-recording', 'https://www.facebook.com/reel/1246404543666534/', 'Grabación · Saludo de Riberalta')
const trinidadOutreach = recording('bo-trinidad-outreach-recording',
  'https://www.facebook.com/Lldm.trinidad.Bolivia/videos/343402786557458/', 'Extracto · Evangelización en Trinidad')
const trinidadGreeting = recording('bo-trinidad-greeting-recording', 'https://www.facebook.com/reel/935735892613450/', 'Grabación · Saludo de Trinidad')
const centralGreeting = recording('bo-cochabamba-greeting-recording', 'https://www.facebook.com/reel/812911241509298/', 'Grabación · Saludo de Cochabamba')
const laPazConcert = recording('bo-el-alto-la-paz-choir-recording', 'https://www.facebook.com/reel/701864997751346/', 'Grabación · Concierto coral · La Paz')
const laPazTempleAnniversary = recording('bo-el-alto-la-paz-temple-anniversary-recording',
  'https://www.facebook.com/reel/1524078477938542/', 'Grabación · Aniversario del templo de La Paz')
const oruroBaptism = recording('bo-oruro-baptism-recording', 'https://www.facebook.com/noticiaslldmnews/videos/264471312522318/', 'Grabación · Bautismos en Oruro')
const lasBrisasGreeting = recording('bo-las-brisas-greeting-recording', 'https://www.facebook.com/laluzdelmundobo/videos/1888674331953295/', 'Grabación · Saludo de Las Brisas')
const orienteSundaySchool = recording('bo-las-brisas-sunday-school-excerpt',
  'https://www.facebook.com/100071744772809/videos/226056975241648/', 'Extracto · Escuela dominical · 1 mar. 2020')
const palmiraGreeting = recording('bo-santa-cruz-palmira-greeting-recording',
  'https://www.facebook.com/laluzdelmundobo/videos/3174886156171888/', 'Grabación · Saludo de Palmira')
const warnesGreeting = recording('bo-warnes-greeting-recording', 'https://www.facebook.com/reel/2368442193607222/', 'Grabación · Saludo de Warnes')
const warnesChoir = recording('bo-warnes-choir-recording', 'https://www.facebook.com/reel/3096743617183061/', 'Grabación · Coro de Warnes')
const tarijaGreeting = recording('bo-tarija-greeting-recording', 'https://www.facebook.com/100064594843430/videos/2295508644035749/', 'Grabación · Saludo de Tarija')
const sucreGreeting = recording('bo-sucre-greeting-recording', 'https://www.facebook.com/reel/4515370358689141/', 'Grabación · Saludo de Sucre')
const yacuibaGreeting = recording('bo-yacuiba-greeting-recording', 'https://www.facebook.com/reel/5644584468904756/', 'Grabación · Saludo de Yacuiba')

export const boliviaCongregations = [
  {
    slug: 'bo-beni-riberalta', name: 'Riberalta', locality: 'Riberalta', region: beni,
    address: 'XXH4+5M7, Riberalta, Bolivia',
    point: osm('way/409178559', -11.0221124, -66.042837, 'Avenida Jacaranda'),
    sources: [
      { name: 'Congregación de Riberalta · Archivo', url: 'https://www.facebook.com/lldmriberalta.bolivia/reels/' },
      { name: 'Google Maps · Ficha pública en Avenida Jacaranda', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Av+Jacaranda+Riberalta+Bolivia+XXH4%2B5M7' },
      { name: 'Congregación de Riberalta · Saludo', url: riberaltaGreeting.url },
    ],
    destinations: [riberaltaGreeting],
  },
  {
    slug: 'bo-beni-trinidad', name: 'Trinidad', locality: 'Trinidad', region: beni,
    address: '54FP+W3F, Trinidad, Bolivia',
    point: osm('way/968427251', -14.82519386, -64.86494353, 'Vía de acceso'),
    sources: [
      { name: 'Congregación de Trinidad · Archivo', url: 'https://www.facebook.com/Lldm.trinidad.Bolivia/reels/' },
      { name: 'Google Maps · Ficha pública en Trinidad', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Trinidad+Beni+Bolivia' },
      { name: 'Congregación de Trinidad · Evangelización', url: trinidadOutreach.url },
      { name: 'Congregación de Trinidad · Saludo', url: trinidadGreeting.url },
    ],
    destinations: [trinidadOutreach, trinidadGreeting],
  },
  {
    slug: 'bo-cochabamba-centro', name: 'Cochabamba · Central', locality: 'Cochabamba', region: 'Cochabamba, Bolivia',
    address: 'Av. Melchor Pérez de Olguín 1166, Cochabamba, Bolivia',
    point: osm('way/319054102', -17.3829, -66.1765314, 'Avenida Melchor Pérez de Olguín'),
    sources: [
      { name: 'Congregación de Cochabamba · Información pública', url: 'https://www.facebook.com/100064672726581/about_contact_and_basic_info/' },
      { name: 'Google Maps · Ficha pública en Avenida Melchor Pérez', url: 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+Av+Melchor+P%C3%A9rez+de+Olgu%C3%ADn+1166+Cochabamba+Bolivia' },
      { name: 'Congregación de Cochabamba · Saludo', url: centralGreeting.url },
    ],
    destinations: [centralGreeting],
  },
  {
    slug: 'bo-el-alto', name: 'El Alto', locality: 'El Alto', region: 'La Paz, Bolivia',
    address: '57MHGRFG+G3',
    point: osm('way/156859672', -16.4762972, -68.1745984, 'Calle Oruro'),
    sources: [
      { name: 'Página de la congregación', url: 'https://www.facebook.com/p/Iglesia-La-Luz-Del-Mundo-El-Alto-La-Paz-Bolivia-100069293484638/' },
      { name: 'Google Maps · Ficha pública en Calle Oruro', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Columna+y+Apoyo+de+la+Verdad+El+Alto+Bolivia' },
      { name: 'Congregación de El Alto · Concierto coral en La Paz', url: laPazConcert.url },
      { name: 'Congregación de El Alto · Aniversario del templo de La Paz', url: laPazTempleAnniversary.url },
    ],
    destinations: [laPazConcert, laPazTempleAnniversary],
  },
  {
    slug: 'bo-oruro', name: 'Oruro', locality: 'Oruro', region: 'Oruro, Bolivia',
    address: '3VFV+QM9, Oruro, Bolivia',
    point: osm('way/981892839', -17.92554812, -67.10574875, 'Vía de acceso'),
    sources: [
      { name: 'Congregación de Oruro · Información pública', url: 'https://www.facebook.com/100064562507546/about_contact_and_basic_info/' },
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Oruro+Bolivia' },
      { name: 'LLDM News · Bautismos en Oruro', url: oruroBaptism.url },
    ],
    destinations: [oruroBaptism],
  },
  {
    slug: 'bo-santa-cruz-las-brisas', name: 'Santa Cruz de la Sierra · Las Brisas', locality: 'Santa Cruz de la Sierra', region: santaCruz,
    address: 'Calle Río Madera 160, Santa Cruz de la Sierra, Bolivia',
    point: osm('way/85185124', -17.7481369, -63.17881205, 'Calle Río Madera'),
    sources: [
      { name: 'Congregación de Las Brisas · Ubicación publicada', url: 'https://www.facebook.com/laluzdelmundobo/videos/1845978109563502/' },
      { name: 'Google Maps · Ficha pública en Río Madera', url: 'https://maps.app.goo.gl/mnYb1wr9hwSdR5ReA' },
      { name: 'Congregación de Las Brisas · Publicaciones', url: 'https://www.findglocal.com/BO/Santa-Cruz-de-la-Sierra/205238092920020/Iglesia-La-Luz-del-Mundo---Santa-Cruz%2C-Bolivia' },
      { name: 'LLDM News · Reportaje de Santa Cruz', url: 'https://lldmnews.com/1297-2/' },
      { name: 'Congregación de Las Brisas · Saludo', url: lasBrisasGreeting.url },
      { name: 'Zona Oriente · Escuela dominical', url: orienteSundaySchool.url },
    ],
    destinations: [orienteSundaySchool, lasBrisasGreeting],
  },
  {
    slug: 'bo-santa-cruz-palmira', name: 'Santa Cruz de la Sierra · Palmira', locality: 'Santa Cruz de la Sierra', region: santaCruz,
    point: osm('node/415163462', -17.7834217, -63.1820853, 'Punto de la ciudad', 'locality'),
    sources: [
      { name: 'La Luz del Mundo Santa Cruz · Congregación de Palmira', url: palmiraGreeting.url },
    ],
    destinations: [palmiraGreeting],
  },
  {
    slug: 'bo-santa-cruz-satelite-norte', name: 'Warnes · Satélite Norte', locality: 'Satélite Norte', region: santaCruz,
    point: osm('node/3049822600', -17.6029928, -63.1342489, 'Barrio Satélite Norte', 'locality'),
    sources: [
      { name: 'Congregación de Satélite · Información pública', url: 'https://www.facebook.com/100082012389654/about_contact_and_basic_info/' },
      { name: 'LLDM News · Bautismos en Satélite Norte', url: 'https://lldmnews.com/2571-2/' },
    ],
  },
  {
    slug: 'bo-santa-cruz-warnes', name: 'Warnes · La Noria', locality: 'Warnes', region: santaCruz,
    address: 'FRPH+3R8, Warnes, Bolivia',
    point: osm('way/250535891', -17.51481221, -63.17034767, 'Calle La Noria'),
    sources: [
      { name: 'Congregación de Warnes · Información pública', url: 'https://www.facebook.com/LLDMWarnes/about_contact_and_basic_info/' },
      { name: 'Google Maps · Ficha pública en La Noria', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+La+Noria+Warnes+Bolivia' },
      { name: 'Congregación de Warnes · Saludo', url: warnesGreeting.url },
      { name: 'Congregación de Warnes · Coro', url: warnesChoir.url },
    ],
    destinations: [warnesGreeting, warnesChoir],
  },
  {
    slug: 'bo-sucre', name: 'Sucre', locality: 'Sucre', region: 'Chuquisaca, Bolivia',
    point: locality(3903987, -19.03332, -65.26274),
    sources: [
      { name: 'Congregación de Sucre · Información pública', url: 'https://www.facebook.com/profile.php?id=61553105589241&sk=about_contact_and_basic_info' },
      { name: 'Congregación de Sucre · Saludo', url: sucreGreeting.url },
    ],
    destinations: [sucreGreeting],
  },
  {
    slug: 'bo-tarija', name: 'Tarija', locality: 'Tarija', region: 'Tarija, Bolivia',
    point: locality(3903320, -21.53549, -64.72956),
    sources: [
      { name: 'Congregación de Tarija · Información pública', url: 'https://www.facebook.com/61577821014865/about_contact_and_basic_info/' },
      { name: 'Congregación de Tarija · Saludo', url: tarijaGreeting.url },
    ],
    destinations: [tarijaGreeting],
  },
  {
    slug: 'bo-yacuiba', name: 'Yacuiba', locality: 'Yacuiba', region: 'Tarija, Bolivia',
    point: locality(3901178, -22.01643, -63.67753),
    sources: [
      { name: 'Congregación de Yacuiba · Publicación de 2024', url: 'https://www.facebook.com/820397101642256/videos/1387298272679649/' },
      { name: 'Congregación de Yacuiba · Saludo', url: yacuibaGreeting.url },
    ],
    destinations: [yacuibaGreeting],
  },
].map(({ point: { source, ...position }, sources, destinations = [], ...church }) => ({
  ...church, ...position, country_code: 'BO', time_zone: 'America/La_Paz', reviewed_on: reviewedOn,
  sources: [source, ...sources], schedules: [], destinations,
}))

export const boliviaBroadcasts = [
  {
    publisher: nationalPublisher,
    ...recording('lldm-bolivia-fifty-years-recording', 'https://www.facebook.com/reel/1096179709970111/', 'Grabación · 50 años en Bolivia'),
  },
  {
    publisher: nationalPublisher,
    ...recording('lldm-bolivia-centennial-preparations', 'https://www.facebook.com/reel/1041693042284115/', 'Grabación · Preparativos del centenario'),
  },
  {
    id: 'lldm-bolivia-reels', publisher: nationalPublisher, label: 'Archivo de videos', provider: 'facebook',
    url: 'https://www.facebook.com/IglesiaLaLuzDelMundoBolivia/reels/', kind: 'channel', state: 'unknown', reviewed_on: reviewedOn,
  },
]
